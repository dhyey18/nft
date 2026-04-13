import Web3 from 'web3';
import { useQuery } from 'react-query';
import { useHttp } from './http.service';

export const useLastRevealedTokenId = () => {
  const http = useHttp();
  const { data, loading, refetch } = useQuery('lastRevealedTokenId', () => http.get('/reveal/last-revealed-token-id'));

  return {
    lastRevealedTokenId: data?.last_revealed_token_id,
    isLoading: loading,
    refetch,
  };
};

export const useNrOfReservedTokens = ({ provider, account }) => {
  const { data, loading, refetch } = useQuery('nrOfReservedTokens', async () => {
    const abi = `
      [
        {
          "inputs": [],
          "name": "nrOfReservedTokens",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function"
        }
      ]
    `;
    const web3 = new Web3(provider);
    web3.eth.handleRevert = true;
    const contractObj = new web3.eth.Contract(JSON.parse(abi), '0x54442d0a5849AC1CFedd78F892154328f2c5b238');
    const nr = await contractObj.methods.nrOfReservedTokens().call({ from: account });
    return parseInt(`${nr}`, 10);
  });

  return {
    nrOfReservedTokens: data,
    isLoading: loading,
    refetch,
  };
};
