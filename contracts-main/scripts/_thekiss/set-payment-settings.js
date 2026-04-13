const hre = require('hardhat');

/* eslint-disable no-undef */

const adminCAddress = '0xc95F437E16E27ee3e375528C54914a4E3c30b358';
const artDropCAddress = '0xbe4b576245Ae007C4052336e790db0DB12953599';
const paymentAdapterCAddress = '0x2D356B63d25d2b2C5e8c666B5E1cfa211ddEf424';

async function main() {

  const [
    admin1,
    admin2,
    admin3,
    admin4,
    admin5,
  ] = await ethers.getSigners();

  console.log({
    admin1: admin1.address,
    admin2: admin2.address,
    admin3: admin3.address,
    admin4: admin4.address,
    admin5: admin5.address,
  });

  const arteQAdminContract = await hre.ethers.getContractFactory('arteQAdmin', admin1);
  adminC = await arteQAdminContract.attach(adminCAddress);
  console.log('adminC: ' + adminC.address);

  const arteQArtDropContract = await ethers.getContractFactory('arteQArtDrop', admin1);
  const artDropC = await arteQArtDropContract.attach(artDropCAddress);
  console.log('artDropC:', artDropC.address);

  const arteQPaymentAdapterContract = await ethers.getContractFactory('arteQPaymentAdapter', admin1);
  const paymentAdapterC = await arteQPaymentAdapterContract.attach(paymentAdapterCAddress);
  console.log('paymentAdapterC:', paymentAdapterC.address);
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
