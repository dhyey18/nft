const { service } = require('./service');

const getBalance = async (address, contractAddress, { chain, network }) => {

  const abi = [
    {
      constant: true,
      inputs: [{ name: '_owner', type: 'address' }],
      name: 'balanceOf',
      outputs: [{ name: 'balance', type: 'uint256' }],
      type: 'function',
    },
    {
      constant: true,
      inputs: [],
      name: 'decimals',
      outputs: [{ name: 'decimals', type: 'uint256' }],
      type: 'function',
    },
  ];
  const provider = service.getProvider(chain, network);
  const contract = new provider.eth.Contract(abi, contractAddress);
  return {
    balance: await contract.methods.balanceOf(address).call(),
    decimals: await contract.methods.decimals().call(),
  };
};

module.exports = {
  erc20Service: {
    getBalance,
  }
};

