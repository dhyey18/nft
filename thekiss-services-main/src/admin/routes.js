const { Router } = require('express');
const updateMintTxMiddleware = require('./middleware/update-mint-tx.middleware');
const {
  createNewRewardDefMiddleware,
  updateRewardDefMiddleware
} = require('./middleware/reward-def.middleware');
const {
  getAllRewardDefs,
  updateRewardDef,
  createRewardDef
} = require('./controllers/reward-def.controller');
const {
  getAllRewardClaims,
} = require('./controllers/reward-claims.controller');
const {
  getPayments,
  getPaymentsSummary,
  updateMintTx,
} = require( './controllers/payments.controller');
const {
  getProfiles,
} = require( './controllers/profiles.controller');
const {
  getTokens,
  syncToken,
} = require( './controllers/tokens.controller');
const {
  getLastRevealedTokenId,
  getRandomTokenOrdinals,
  updateTokenMapping,
} = require( './controllers/reveal.controller');
const { getMuiLicense } = require('./controllers/license.controller');
const { getDashboardStats, getAmbassadorsStats } = require('./controllers/stats.controller');
const { getTickets } = require('./controllers/tickets.controller');

const adminRoutes = Router();

adminRoutes.get('/rewards/defs', getAllRewardDefs);
adminRoutes.post('/rewards/defs/:id', ...updateRewardDefMiddleware, updateRewardDef);
adminRoutes.post('/rewards/defs', ...createNewRewardDefMiddleware, createRewardDef);

adminRoutes.get('/rewards/claims', getAllRewardClaims);

adminRoutes.get('/payments', getPayments);
adminRoutes.post('/payments/update-mint-tx', ...updateMintTxMiddleware, updateMintTx);
adminRoutes.get('/payments/summary', getPaymentsSummary);

adminRoutes.get('/profiles', getProfiles);

adminRoutes.get('/tokens', getTokens);
adminRoutes.post('/tokens/sync/:tokenId', syncToken);

adminRoutes.get('/tickets', getTickets);

adminRoutes.get('/mui-license', getMuiLicense);

adminRoutes.get('/dashboard-stats', getDashboardStats);

adminRoutes.get('/ambassadors-stats', getAmbassadorsStats);

adminRoutes.get('/reveal/last-revealed-token-id', getLastRevealedTokenId);
adminRoutes.get('/reveal/random-token-ordinals/:count', getRandomTokenOrdinals);
adminRoutes.post('/reveal/update-token-mapping', updateTokenMapping);

module.exports = {
  adminRoutes,
};
