const axios = require('axios');
const { getLogger } = require('../../services/logger.service');

const REVEAL_AGENT_BASE_URL = 'http://127.0.0.1:9000/thekiss/revealagent/api/v1';

const getLastRevealedTokenId = () => {
  return new Promise((resolve, reject) => {
    axios
      .get(
        `${REVEAL_AGENT_BASE_URL}/last-revealed-token-id`
      ).then((resp) => {
        // console.log(resp.data);
        resolve(resp.data);
      }).catch((error) => {
        getLogger().error(error);
        reject(error);
      });
  });
};

const getRandomTokenOrdinals = async (count) => {
  return new Promise((resolve, reject) => {
    axios
      .get(
        `${REVEAL_AGENT_BASE_URL}/random-token-ordinals/${count}`
      ).then((resp) => {
        // console.log(resp.data);
        resolve(resp.data);
      }).catch((error) => {
        getLogger().error(error);
        reject(error);
      });
  });
};

const updateTokenMapping = async (tokenOrdinals) => {
  return new Promise((resolve, reject) => {
    axios
      .post(
        `${REVEAL_AGENT_BASE_URL}/update-token-mapping`, {
          token_ordinals: tokenOrdinals,
        },
      ).then((resp) => {
        // console.log(resp.data);
        resolve(resp.data);
      }).catch((error) => {
        getLogger().error(error);
        reject(error);
      });
  });
};

module.exports = {
  getLastRevealedTokenId,
  getRandomTokenOrdinals,
  updateTokenMapping,
};
