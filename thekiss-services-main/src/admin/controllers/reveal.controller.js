const { getLogger } = require('../../services/logger.service');
const revealService = require('../services/reveal.service');

const getLastRevealedTokenId = async (req, res) => {
  try {
    const resp = await revealService.getLastRevealedTokenId();
    res.json(resp);
  } catch (e) {
    getLogger().error(e);
    res.status(503).json({ error: 'upstream error' });
  }
};

const getRandomTokenOrdinals = async (req, res) => {
  const count = req?.params?.count;
  if (typeof count === 'undefined') {
    res.status(400).json({ error: 'count is not provided' });
    return;
  }
  try {
    const resp = await revealService.getRandomTokenOrdinals(count);
    res.json(resp);
  } catch (e) {
    getLogger().error(e);
    res.status(503).json({ error: 'upstream error' });
  }
};

const updateTokenMapping = async (req, res) => {
  try {
    const resp =
      await revealService.updateTokenMapping(req.body.token_ordinals);
    res.json(resp);
  } catch (e) {
    getLogger().error(e);
    res.status(503).json({ error: 'upstream error' });
  }
};

module.exports = {
  getLastRevealedTokenId,
  getRandomTokenOrdinals,
  updateTokenMapping,
};
