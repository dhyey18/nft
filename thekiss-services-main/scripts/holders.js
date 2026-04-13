const axios = require('axios');
const fs = require('fs');
const readline = require('readline');

const delay = async (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const getTokens = async (address, contractAddress) => {
  const moralisApiURL = 'https://deep-index.moralis.io/api/v2';
  const moralisApiKey = 'CzD8zGkIxD3y2Wn088vNVlCu38O6ESCGfJaqzLaMvJNLVtStahYY5TdFBuMqYDyw';
  const resp = await axios.get(
    `${moralisApiURL}/${address}/nft?chain=eth&format=decimal`,
    {
      headers: {
        'X-API-Key': moralisApiKey,
      },
    }
  );
  return resp.data.result
    .filter((token) => token.token_address.toLowerCase() === contractAddress.toLowerCase())
    .map((token) => ({ ...token, metadata: JSON.parse(token.metadata) }));
};

const process = async (inFilePath, outFilePath) => {
  const theKissContract = '0x54442d0a5849ac1cfedd78f892154328f2c5b238';
  const inRD = readline.createInterface({
    input: fs.createReadStream(inFilePath),
    crlfDelay: Infinity
  });
  const outFile = fs.createWriteStream(outFilePath, { encoding: 'utf8' });
  let ctr = 1;
  for await (const line of inRD) {
    if (ctr > 1) {
      const tokens = line.split(',');
      const cryptoAddress = tokens[2].toLowerCase().replace(new RegExp('"', 'g'), '');
      console.log(cryptoAddress);
      const nfts = await getTokens(
        cryptoAddress,
        theKissContract
      );
      outFile.write(line + `, ${nfts.length}\n`);
      // await delay(10);
    } else {
      outFile.write(line + ',"Nr of Owned TheKiss NFTs"\n');
    }
    ctr += 1;
  }
  outFile.close();
};

(async () => {
  await process('./emails.csv', './out.csv');
})();
