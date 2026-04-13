const hre = require('hardhat');
const { getContractAddress } = require('@ethersproject/address');

const adminCAddress = '0xdac2a01345C8031a78Df71D1b713053c00D20338';
const contractAddress = '0x54442d0a5849AC1CFedd78F892154328f2c5b238';

async function main() {

  const [
    deployer,
    admin1,
    admin2,
    admin3,
    admin4,
  ] = await ethers.getSigners();

  console.log('deployer: ' + deployer.address);

  const operator = deployer;

  const arteQAdminContract = await hre.ethers.getContractFactory('arteQAdmin', deployer);
  adminC = await arteQAdminContract.attach(adminCAddress);
  console.log('adminC: ' + adminC.address);

  const getApprovedTask = async () => {
    console.log('creating the task ...');
    const tx = await adminC.connect(admin1).createTask('This is an example task', {gasLimit: 1000 * 1000});
    const receipt = await tx.wait();
    const taskId = receipt.events[0].args[1].toNumber();
    console.log('task ' + taskId + ' is created');
    console.log('admin 1 approving the task ...');
    await adminC.connect(admin1).approveTask(taskId, {gasLimit: 1000 * 1000});
    console.log('admin 2 approving the task ...');
    await adminC.connect(admin2).approveTask(taskId, {gasLimit: 1000 * 1000});
    console.log('admin 3 approving the task ...');
    await adminC.connect(admin3).approveTask(taskId, {gasLimit: 1000 * 1000});
    console.log('admin 4 approving the task ...');
    await adminC.connect(admin4).approveTask(taskId, {gasLimit: 1000 * 1000});
    return taskId;
  };

  const advanceStage = async () => {
    const taskId = await getApprovedTask();
    const tx = await contract.connect(admin1).advanceStage(taskId, {gasLimit: 1000 * 1000});
    await tx.wait();
  };

  const retreatStage = async () => {
    const taskId = await getApprovedTask();
    const tx = await contract.connect(admin1).retreatStage(taskId, {gasLimit: 1000 * 1000});
    await tx.wait();
  };

  const arteQArtDrop = await ethers.getContractFactory('arteQArtDrop', deployer);
  contract = await arteQArtDrop.attach(contractAddress);
  /*const contract = await arteQArtDrop.deploy(
        adminCAddress,
        "The Kiss by Gustav Klimt - Belvedere + arteQ [Rinkeby Test]",
        "TheKissNFTDropRinkebyTest",
        ethers.utils.parseEther("0.65"),
        ethers.utils.parseEther("0.00"),
        "ipfs://QmR3bo4GZM3faHdSXrma1a3byN8MbEesCcKeXdufxoA2NU",
        "ipfs://QmPUBpKwmLHEM75xhPo8PdL9qR5kLd12zy8p9meNTvHWn7"
    );
    await contract.deployed();*/
  console.log('Contract is deployed to:', contract.address);

  console.log('[before] stage: ', (await contract.connect(operator).stage()).toNumber());
  console.log('[before] nr of whitelisted accounts: ', (await contract.connect(operator).nrOfWhitelistedAccounts()).toNumber());
  console.log('[before] nr of reserved tokens: ', (await contract.connect(operator).nrOfReservedTokens()).toNumber());
  console.log('[before] default token uri: ', (await contract.connect(operator).defaultTokenURI()));
  console.log('[before] genesis token uri: ', (await contract.connect(operator).tokenURI(0)));
  console.log('[before] price per token: ', (ethers.utils.formatEther(await contract.connect(operator).pricePerToken(), 'ETHER')));

  {
    await advanceStage();
    console.log('stage is advanced');
  }
  /*{
        await retreatStage();
        console.log('stage is retreated');
    }*/
  /*{
        const taskId = await getApprovedTask();
        await contract.connect(admin1).setDefaultTokenURI(taskId, 'https://arteq.mypinata.cloud/ipfs/QmaHLGiJsa6MxFCZk6fM59qT8Cgz4XY2Agkvqd3To3Z5dT', {gasLimit: 1000 * 1000});
        console.log('default token uri is set');
    }*/
  /*{
        const taskId = await getApprovedTask();
        await contract.connect(admin1).setGenesisTokenURI(taskId, 'https://arteq.mypinata.cloud/ipfs/QmfVRk76xbyiWSTnnrxgT5oawbNEhJWB9HxYTmXPv1mAmH', {gasLimit: 1000 * 1000});
        console.log('genesis token uri is set');
    }*/

  /*{
        const taskId = await getApprovedTask();
        await adminC.connect(admin1).addFinalizer(taskId, contract.address, {gasLimit: 1000 * 1000});
        console.log('art drop contract is set as finalizer');
    }
    {
        const taskId = await getApprovedTask();
        await contract.connect(admin1).addOperator(taskId, operator.address, {gasLimit: 1000 * 1000});
        console.log('deployer is set as operator');
    }*/
  /*{
        const taskId = await getApprovedTask();
        const tx = await contract.connect(admin1).setPricePerToken(taskId, ethers.utils.parseEther("0.005"), {gasLimit: 1000 * 1000});
        await tx.wait();
        console.log('price is set');
    }*/
  /*{
        const tx = await contract.connect(operator).addToWhitelistedAccounts(
          [
            '0x0162832507B215B0811D957b0B587c92D9413257',
            '0x548730EF6C35CCaC1Caa7772c2F24d153Ef3b1d9',
            '0x6D28744f7DcdD8A65b23b6F53134dFd1bed3Bc8b',
            '0xC620F1f516312f2b21E7d98a75e09303D2d438Ed',
            '0x2532D200c8ddb06a202fE5FD4d855435b677cF34', // Soheil
            '0x450f1353cB41A752394D0d31E37d2fD28492D8CB', // Mehrdad
            '0x9db9C1D0283B32F98b6bEd7F304e46738B102562', // Kam Test
            '0xC5Eb7bD985D9617C9dFAB5d72cecFbf7E20477cE', // Kam Test
            '0x05bE8A6AF4037A60cf37E3Acb2d1633335767935', // Kam Test
            '0xB9FC8D02b3F3cE3a067B3A354C1Ccb7762C14665', // Kam Test
            '0xD650d1Ba25921d6FA55C9dd67cF67E88Caf25704', // Kam Test
          ],
          [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4]
          , {gasLimit: 12 * 1000 * 1000});
        console.log(tx.hash);
        await tx.wait();
    }*/
  /*{
        const tx = await contract.connect(operator).addToWhitelistedAccounts(
          [
            '0xe854543299f6aa0Aa9335B8978Acf2336E6A211F',
          ],
          [4]
          , {gasLimit: 12 * 1000 * 1000});
        console.log(tx.hash);
        await tx.wait();
    }*/

  console.log('[after] stage: ', (await contract.connect(operator).stage()).toNumber());
  console.log('[after] nr of whitelisted accounts: ', (await contract.connect(operator).nrOfWhitelistedAccounts()).toNumber());
  console.log('[after] nr of reserved tokens: ', (await contract.connect(operator).nrOfReservedTokens()).toNumber());
  console.log('[after] default token uri: ', (await contract.connect(operator).defaultTokenURI()));
  console.log('[after] genesis token uri: ', (await contract.connect(operator).tokenURI(0)));
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
