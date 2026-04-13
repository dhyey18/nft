import axios from 'axios';

export const getCoins = () => new Promise((resolve, reject) => {
  axios
  .get('https://sandbox-api.coinmarketcap.com/v1/cryptocurrency/listings/latest', {
    headers: {
      'X-CMC_PRO_API_KEY': 'b54bcf4d-1bca-4e8e-9a24-22ff2c3d462c',
    },
  })
  .then((response) => {
    resolve(response?.data);
  })
  .catch(ex => {
    console.log(ex);
    reject(ex);
  });
});
