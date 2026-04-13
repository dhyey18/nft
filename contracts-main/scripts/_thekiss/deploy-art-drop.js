/* eslint-disable no-undef */

const {
  getAccounts,
  getAddresses,
} = require('./common');

async function main() {

  const { admin1 } = await getAccounts();
  const { adminCAddress } = getAddresses();

  const arteQAdminContract = await hre.ethers.getContractFactory('arteQAdmin', admin1);
  adminC = await arteQAdminContract.attach(adminCAddress);
  console.log('adminC: ' + adminC.address);

  console.log('deploying ...');

  const arteQArtDropContract = await ethers.getContractFactory('arteQArtDrop', admin1);
  const artDropC = await arteQArtDropContract.deploy(
    adminC.address,
    'The Kiss by Gustav Klimt - Belvedere + arteQ [Goerli Test]',
    'TheKissNFTDropGoerliTest',
    ethers.utils.parseEther('0.65'),
    ethers.utils.parseEther('0.00'),
    'ipfs://QmR3bo4GZM3faHdSXrma1a3byN8MbEesCcKeXdufxoA2NU',
    'ipfs://QmPUBpKwmLHEM75xhPo8PdL9qR5kLd12zy8p9meNTvHWn7'
  );
  await artDropC.deployed();
  console.log('artDropC:', artDropC.address);
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
