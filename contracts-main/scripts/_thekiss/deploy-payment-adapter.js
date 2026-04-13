/* eslint-disable no-undef */

const { getAccounts, getAddresses, getEgwPlanId } = require('./common');

async function main() {
  const { admin1 } = await getAccounts();
  const { adminCAddress, artDropCAddress, egwCAddress, payoutAddress } =
    getAddresses();

  const arteQAdminContract = await hre.ethers.getContractFactory(
    'arteQAdmin',
    admin1
  );
  adminC = await arteQAdminContract.attach(adminCAddress);
  console.log('adminC: ' + adminC.address);

  const arteQArtDropContract = await ethers.getContractFactory(
    'arteQArtDrop',
    admin1
  );
  const artDropC = await arteQArtDropContract.attach(artDropCAddress);
  console.log('artDropC:', artDropC.address);

  console.log('deploying ...');

  const arteQPaymentAdapterContract = await ethers.getContractFactory(
    'arteQPaymentAdapter',
    admin1
  );

  let payoutAccount = payoutAddress;
  if (payoutAccount === '') {
    payoutAccount = admin1.address;
  }

  const args = [
    adminC.address,
    artDropC.address,
    egwCAddress, // egw
    getEgwPlanId(), // egwPlanId
    1850 * 10 ** 6, // 1850 EUR
    'MicroEUR',
    payoutAccount,
  ];
  console.log({ args });

  const estimatedGas = await ethers.provider.estimateGas(
    arteQPaymentAdapterContract.getDeployTransaction(...args)
  );
  console.log({ estimatedGas });

  const paymentAdapterC = await arteQPaymentAdapterContract.deploy(...args);
  console.log('paymentAdapterC:', paymentAdapterC.address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
