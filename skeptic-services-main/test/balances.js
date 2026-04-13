const { expect } = require('chai');
const axios = require('axios');
const { prepare } = require('./prepare');
const helpers = require('./helpers');
const { baseURL, tokenHeaderKey } = require('./config');
const { it, describe, beforeEach } = require('mocha');

const { USER_ROLE } = require('../src/modules/common/constants/roles');
const { PERSONAL_WEBSITE, FORUM } = require('../src/modules/common/constants/links');
const { INSTAGRAM, TWITTER } = require('../src/modules/common/constants/social');

const test =
  {
    input: {
      origin: 'https://app1.testProject1.com',
      network: 'rinkeby',
      message: '0x0a57656c636f6d6520746f20546865204b697373204e46542041727444726f702070726573656e7465642062792042656c766564657265202b206172746551210a0a596f75206e65656420746f207369676e2074686973206d65737361676520696e206f7264657220746f207573652042656c766564657265202b2061727465512073657276696365732e204279207369676e696e672074686973206d6573736167652c20796f75206167726565207769746820746865207072697661637920706f6c69637920616e6420746865207465726d73206f6620736572766963652e20546865792063616e20626520666f756e642061740a68747470733a2f2f7468656b6973732e6172742f732f544f532e68746d6c2e0a0a456e6a6f7920746865204e465420776f726c6421',
      signature: '0x942a2bc0c50ca1ccb218154bc3b5468d7de9cb70804efdfe3246418cc249cb985cc0e2da1b4ba09f65117c7028f82c7c2472a21b51c4ffd546dd626a419d57451b',
      cryptoAddress: {
        address: '0x9db9c1d0283b32f98b6bed7f304e46738b102562',
        chain: 'ethereum',
        type: 'account',
      },
      rcToken: '1234567890',
    },
    expected: {
      statusCode: 200,
      bodyRE: /^[a-zA-Z0-9]{32}$/,
    }
  };

describe('self balances', () => {

  let token;
  let loginTs;

  beforeEach(async () => {
    await prepare();
    // read now
    {
      const config = {
        method: 'get',
        url: `${baseURL}/misc/now`,
      };
      const resp = await axios.request(config);
      loginTs = parseInt(resp.data);
    }
    // try to authenticate
    {
      const config = {
        method: 'post',
        url: `${baseURL}/auth/wallet`,
        headers: {
          origin: test.input.origin,
        },
        data: {
          message: test.input.message,
          signature: test.input.signature,
          crypto_address: test.input.cryptoAddress,
          network: test.input.network,
          rc_token: test.input.rcToken,
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(test.expected.statusCode);
      if (resp.status === 200) {
        token = resp.data;
      }
      if (test.expected.body) {
        expect(resp.data).to.deep.equal(test.expected.body);
      } else if (test.expected.bodyRE) {
        expect(token).to.match(test.expected.bodyRE);
      }
    }
  });

  it('invalid request', async () => {
    // TODO(kam)
  });

  it('read ETH, ERC20, and NFT balances of self account', async () => {
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'post',
        url: `${baseURL}/identity/balances`,
        headers,
        data: {
          coins: [
            {
              chain: 'ethereum',
              network: 'rinkeby',
            },
            {
              chain: 'ethereum',
              network: 'mainnet',
            },
            {
              chain: 'polygon',
              network: 'mainnet',
            },
            {
              chain: 'polygon',
              network: 'mumbai',
            },
          ],
          tokens: [
            {
              crypto_address: {
                address: '0x04f52B47C09b3BF029812866b851F1D162671D7C',
                chain: 'ethereum',
              },
              network: 'rinkeby',
            },
          ],
          nfts: [
            {
              crypto_address: {
                address: '0xd9d1c68e62e841089fdfc39276ba7bdd5c63d79c',
                chain: 'ethereum',
              },
              network: 'rinkeby',
            },
            {
              crypto_address: {
                address: '0x2953399124F0cBB46d2CbACD8A89cF0599974963',
                chain: 'polygon',
              },
              network: 'mainnet',
            },
          ]
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      expect(resp.data.coins).to.deep.equal([
        {
          chain: 'ethereum',
          network: 'rinkeby',
          balance1: '777000',
          balance2: '0.000000000000777',
        },
        {
          chain: 'ethereum',
          network: 'mainnet',
          balance1: '5000000000000000',
          balance2: '0.005'
        },
        {
          chain: 'polygon',
          network: 'mainnet',
          balance1: '473187220674772000',
          balance2: '0.473187220674772'
        },
        {
          chain: 'polygon',
          network: 'mumbai',
          balance1: '126000',
          balance2: '0.000000000000126'
        },
      ]);
      expect(resp.data.tokens).to.deep.equal([
        {
          contract: {
            crypto_address: {
              address: '0x04f52B47C09b3BF029812866b851F1D162671D7C',
              chain: 'ethereum',
            },
            network: 'rinkeby',
          },
          balance: '1205',
          decimals: '0',
        }
      ]);
      expect(resp.data.nfts.length).to.equal(2);
      expect(resp.data.nfts[0].contract).to.deep.equal({
        crypto_address: {
          address: '0xd9d1c68e62e841089fdfc39276ba7bdd5c63d79c',
          chain: 'ethereum',
        },
        network: 'rinkeby',
      });
      expect(resp.data.nfts[0].tokens.map((t) => t.token_id)).to.deep.equal([ '6', '5', '4' ]);
      expect(resp.data.nfts[1].contract).to.deep.equal({
        crypto_address: {
          address: '0x2953399124F0cBB46d2CbACD8A89cF0599974963',
          chain: 'polygon',
        },
        network: 'mainnet',
      });
      expect(resp.data.nfts[1].tokens.map((t) => t.token_id)).to.deep.equal([ '6' ]);
    }
  }).timeout(5000);

  it('read ETH, ERC20, and NFT balances of another account', async () => {
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'post',
        url: `${baseURL}/identity/balances`,
        headers,
        data: {
          identityAddress: {
            address: '0xC5Eb7bD985D9617C9dFAB5d72cecFbf7E20477cE',
            chain: 'ethereum',
            type: 'account',
          },
          coins: [
            {
              chain: 'ethereum',
              network: 'mainnet',
            },
            {
              chain: 'ethereum',
              network: 'rinkeby',
            },
            {
              chain: 'polygon',
              network: 'mainnet',
            },
            {
              chain: 'polygon',
              network: 'mumbai',
            },
          ],
          tokens: [
            {
              crypto_address: {
                address: '0x04f52B47C09b3BF029812866b851F1D162671D7C',
                chain: 'ethereum',
              },
              network: 'rinkeby',
            }
          ],
          nfts: [
            {
              crypto_address: {
                address: '0xd9d1c68e62e841089fdfc39276ba7bdd5c63d79c',
                chain: 'ethereum',
              },
              network: 'rinkeby',
            },
          ]
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      expect(resp.data.coins).to.deep.equal([
        {
          chain: 'ethereum',
          network: 'mainnet',
          balance1: '0',
          balance2: '0'
        },
        {
          chain: 'ethereum',
          network: 'rinkeby',
          balance1: '777000',
          balance2: '0.000000000000777',
        },
        {
          chain: 'polygon',
          network: 'mainnet',
          balance1: '0',
          balance2: '0'
        },
        {
          chain: 'polygon',
          network: 'mumbai',
          balance1: '1575000',
          balance2: '0.000000000001575'
        },
      ]);
      expect(resp.data.tokens).to.deep.equal([
        {
          contract: {
            crypto_address: {
              address: '0x04f52B47C09b3BF029812866b851F1D162671D7C',
              chain: 'ethereum',
            },
            network: 'rinkeby',
          },
          balance: '1659',
          decimals: '0',
        }
      ]);
      expect(resp.data.nfts.length).to.equal(1);
      expect(resp.data.nfts[0].contract).to.deep.equal({
        crypto_address: {
          address: '0xd9d1c68e62e841089fdfc39276ba7bdd5c63d79c',
          chain: 'ethereum',
        },
        network: 'rinkeby',
      });
      expect(resp.data.nfts[0].tokens.map((t) => t.token_id)).to.deep.equal([ '2', '1' ]);
    }
  }).timeout(5000);
});
