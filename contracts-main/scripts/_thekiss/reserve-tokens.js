/* eslint-disable no-undef */

const {
  ZeroAddress,
  getAccounts,
  getAddresses,
  fromWei,
  toETH,
  runTx,
} = require('./common');

async function main() {

  const { admin1, trader1 } = await getAccounts();
  const { adminCAddress, artDropCAddress, paymentAdapterCAddress } = getAddresses();

  const arteQAdminContract = await hre.ethers.getContractFactory('arteQAdmin', admin1);
  adminC = await arteQAdminContract.attach(adminCAddress);
  console.log('adminC: ' + adminC.address);

  const arteQArtDropContract = await ethers.getContractFactory('arteQArtDrop', admin1);
  const artDropC = await arteQArtDropContract.attach(artDropCAddress);
  console.log('artDropC:', artDropC.address);

  const arteQPaymentAdapterContract = await ethers.getContractFactory('arteQPaymentAdapter', admin1);
  const paymentAdapterC = await arteQPaymentAdapterContract.attach(paymentAdapterCAddress);
  console.log('paymentAdapterC:', paymentAdapterC.address);

  const quote = await paymentAdapterC.generateTokenReservationQuote(ZeroAddress, 2);
  // console.log(quote);
  console.log('Reservation amount to pay (USD):', `${quote.quotes[0].amountMicroUSD.div(10**6)}`, 'USD');
  console.log('Reservation amount to pay (ETH):', fromWei(quote.quotes[0].amountCrypto), 'ETH');
  console.log('Discount amount to pay (USD):', `${quote.quotes[0].discountMicroUSD.div(10**6)}`, 'USD');
  console.log('Discount amount to pay:', fromWei(quote.quotes[0].discountCrypto), 'ETH');
  console.log('Fee to pay (USD):', `${quote.feeMicroUSD.div(10**6)}`, 'USD');
  console.log('Fee to pay (ETH):', fromWei(quote.feeCrypto), 'ETH');
  console.log('Total to pay (USD):',
    `${quote.quotes[0].amountMicroUSD.add(quote.feeMicroUSD).div(10**6)}`, 'USD');
  console.log('Total to pay (ETH):', fromWei(quote.totalCrypto), 'ETH');

  await runTx(paymentAdapterC.connect(trader1).reserveTokens(
    ZeroAddress,
    2,
    [],
    {
      value: toETH('2'),
    },
  ));
  console.log('reservation complete');
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
