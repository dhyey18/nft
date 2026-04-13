require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

const { createResponse } = require('./helpers');

const dedicationController = require('./controllers/dedication.controller');
const paymentController = require('./controllers/payment.controller');
const rewardController = require('./controllers/reward.controller');
const statisticsController = require('./controllers/statistics.controller');
const ticketController = require('./controllers/ticket.controller');
const tokensController = require('./controllers/tokens.controller');
const whitelistController = require('./controllers/whitelist.controller');

const { adminRoutes } = require('./admin/routes');

const authMiddleware = require('./middlewares/auth.middleware');
const confirmFiatMiddleware = require('./middlewares/confirm-fiat.middleware');
const claimRewardMiddleware = require('./middlewares/claim-reward.middleware');
const delayMiddleware = require('./middlewares/delay.middleware');
const digestAuthMiddleware = require('./middlewares/digest-auth.middleware');
const maintenanceMiddleware = require('./middlewares/maintenance.middleware.js');
const payCryptoMiddleware = require('./middlewares/pay-crypto.middleware');
const payFiatMiddleware = require('./middlewares/pay-fiat.middleware');
const recaptchaMiddleware = require('./middlewares/recaptcha.middleware');
const quoteMiddleware = require('./middlewares/quote.middleware');
const setEmailMiddleware = require('./middlewares/set-email.middleware');
const setDedicationMiddleware = require('./middlewares/set-dedication.middleware');
const setDedicationSettingsMiddleware = require('./middlewares/set-dedication-settings.middleware');
const uniformErrorsMiddleware = require('./middlewares/uniform-errors.middleware');
const updateDesiredNrDropsMiddleware = require('./middlewares/update-desired-nr-drops.middleware');

const authService = require('./services/auth.service');
const dbService = require('./services/db.service');
const cmcService = require('./services/cmc.service');
const quoteService = require('./services/quote.service');
const loggerService = require('./services/logger.service');
const messagingService = require('./services/messaging.service');
const onChainService = require('./services/onchain.service');
const recaptchaService = require('./services/recaptcha.service');
const redisService = require('./services/redis.service');
const rewardService = require('./services/reward.service');
const paymentService = require('./services/payment.service');
const s3Service = require('./services/s3.service');
const skepticService = require('./services/skeptic.service');
const statisticsService = require('./services/statistics.service');
const ticketService = require('./services/ticket.service');
const unzerService = require('./services/unzer.service');

const profilesService = require('./admin/services/profiles.service');
const adminTokensService = require('./admin/services/tokens.service');

const { getLogger } = require('./services/logger.service');
const tokensService = require('./services/tokens.service');

(async () => {

  await loggerService.init();

  // TODO: Get these from env too
  const PORT = process.env.PORT || 8080;
  const SERVICE_ROUTE_PREFIX = '/arteq/thekiss/v1';

  const {
    CORS_AC_ALLOW_CREDS = 'true',
    CORS_AC_ALLOWED_METHODS = 'GET, POST, PUT, DELETE, OPTIONS',
    CORS_AC_ALLOWED_HEADERS = 'Origin, Content-Type, Accept, X-Skeptic-Token',
    CORS_AC_ALLOWED_ORIGIN = 'https://services-dev.thekiss.art',
    ALLOW_LOCALHOST_ORIGIN = 'false',
    MAINTENANCE_WHITELISTED_DOMAINS = '',
  } = process.env;

  const corsOrigins = (CORS_AC_ALLOWED_ORIGIN +
      `${MAINTENANCE_WHITELISTED_DOMAINS.length > 0 ?
        ',' + MAINTENANCE_WHITELISTED_DOMAINS : ''}`).split(',')
    .map((origin) => `https://${origin}`);

  if (ALLOW_LOCALHOST_ORIGIN === 'true') {
    const localhostOrigin = 'http://localhost:3000';
    console.log(`WARNING: ${localhostOrigin} is a trusted origin now!`);
    corsOrigins.push(localhostOrigin);
  }

  const corsOptions = {
    optionsSuccessStatus: 200,
    origin: corsOrigins,
    credentials: CORS_AC_ALLOW_CREDS,
    methods: CORS_AC_ALLOWED_METHODS,
    allowedHeaders: CORS_AC_ALLOWED_HEADERS,
  };
  getLogger().info(JSON.stringify(corsOptions, null, 2));

  app.use(cors(corsOptions));
  app.use(express.json());
  app.use(maintenanceMiddleware);

  const statsUsername = 'arteqOperator'; //TODO: Feed from env vars
  const statsPassword = '5!G-J3Jwx6W?&sRL9ggHkFd='; // TODO: Feed from env vars

  // Always available
  app.get(
    `${SERVICE_ROUTE_PREFIX}/now`,
    delayMiddleware(300),
    async (req, res) => {
      res.json(createResponse(true, { now: Math.floor(new Date().getTime() / 1000) }));
    }
  );
  // NOTE: As part of recent fixes, this always returns 3.
  app.get(`${SERVICE_ROUTE_PREFIX}/get-stage`,
    delayMiddleware(300),
    async (req, res) => {
      res.json(createResponse(true, { stage: 3 }));
    },
  );
  app.get(`${SERVICE_ROUTE_PREFIX}/statistics`,
    delayMiddleware(300),
    statisticsController.statsController
  );
  app.get(`${SERVICE_ROUTE_PREFIX}/statistics/info`,
    delayMiddleware(300),
    digestAuthMiddleware([{
      user: statsUsername,
      pass: statsPassword,
    }, {
      user: 'belvedereOperator',
      pass: 'Q!Q@kSDZn9u5#m-P#Z^ULT=z',
    }]),
    statisticsController.statisticsInfoController
  );
  app.get(`${SERVICE_ROUTE_PREFIX}/statistics/payments`,
    delayMiddleware(500),
    digestAuthMiddleware([{
      user: statsUsername,
      pass: statsPassword,
    }]),
    statisticsController.statisticsPaymentController,
  );
  app.get(`${SERVICE_ROUTE_PREFIX}/statistics/payments2`,
    delayMiddleware(500),
    digestAuthMiddleware([{
      user: statsUsername,
      pass: statsPassword,
    }]),
    statisticsController.statisticsPayment2Controller,
  );
  app.get(`${SERVICE_ROUTE_PREFIX}/statistics/onchain-payments`,
    delayMiddleware(500),
    digestAuthMiddleware([{
      user: statsUsername,
      pass: statsPassword,
    }]),
    statisticsController.getOnChainPayments,
  );
  app.get(`${SERVICE_ROUTE_PREFIX}/statistics/fiat-paid-wallets`,
    delayMiddleware(500),
    digestAuthMiddleware([{
      user: statsUsername,
      pass: statsPassword,
    }]),
    statisticsController.statisticsFiatPaidWallets,
  );
  app.get(`${SERVICE_ROUTE_PREFIX}/statistics/profiles`,
    delayMiddleware(500),
    digestAuthMiddleware([{
      user: statsUsername,
      pass: statsPassword,
    }]),
    statisticsController.statisticsProfiles,
  );
  app.get(`${SERVICE_ROUTE_PREFIX}/tokens/info/:ordinal`,
    delayMiddleware(200),
    authMiddleware({
      anonymAllowed: true,
    }),
    tokensController.getTokenInfo,
  );
  app.get(`${SERVICE_ROUTE_PREFIX}/tokens/ordinals/:tokenIds`,
    delayMiddleware(200),
    // authMiddleware,
    tokensController.getOrdinalsFromTokenIds,
  );
  app.get(`${SERVICE_ROUTE_PREFIX}/tokens/dedication/:ordinal`,
    delayMiddleware(300),
    authMiddleware(),
    tokensController.getDedication,
  );
  app.post(`${SERVICE_ROUTE_PREFIX}/tokens/dedication/:ordinal`,
    delayMiddleware(300),
    recaptchaMiddleware('setDedicationAction'),
    authMiddleware(),
    ...setDedicationMiddleware,
    tokensController.setDedication,
  );
  app.delete(`${SERVICE_ROUTE_PREFIX}/tokens/dedication/:ordinal`,
    delayMiddleware(300),
    // recaptchaMiddleware('deleteDedicationAction'),
    authMiddleware(),
    tokensController.deleteDedication,
  );

  app.get(`${SERVICE_ROUTE_PREFIX}/dedications/random/:count`,
    delayMiddleware(200),
    tokensController.getRandomDedicationsIfPublic2
  );
  app.get(`${SERVICE_ROUTE_PREFIX}/dedications/settings`,
    delayMiddleware(300),
    authMiddleware(),
    dedicationController.getSettings
  );
  app.post(`${SERVICE_ROUTE_PREFIX}/dedications/settings`,
    delayMiddleware(300),
    authMiddleware(),
    ...setDedicationSettingsMiddleware,
    dedicationController.setSettings
  );

  app.get(`${SERVICE_ROUTE_PREFIX}/dedications/:reference`,
    delayMiddleware(300),
    dedicationController.getDedicationByReference,
  );

  // Dedication screen at museum
  app.get(`${SERVICE_ROUTE_PREFIX}/dedications/search/:query`,
    delayMiddleware(200),
    dedicationController.search
  );
  app.get(`${SERVICE_ROUTE_PREFIX}/dedications/screen/:ordinal`,
    delayMiddleware(200),
    tokensController.getDedicationIfPublic
  );

  // Available only in stage/phase 1 (whitelisting)
  app.get(`${SERVICE_ROUTE_PREFIX}/get-candidate-info`,
    authMiddleware(),
    whitelistController.getCandidateInfo
  );
  app.post(`${SERVICE_ROUTE_PREFIX}/set-email`,
    delayMiddleware(300),
    authMiddleware(),
    ...setEmailMiddleware,
    whitelistController.setEmail
  );
  app.post(`${SERVICE_ROUTE_PREFIX}/update-desired-nr-drops`,
    delayMiddleware(300),
    recaptchaMiddleware('updateDesiredNrDropsAction'),
    authMiddleware(),
    ...updateDesiredNrDropsMiddleware,
    whitelistController.updateDesiredNrDrops
  );

  // Available only in stage/phase 3 (reservation)
  app.get(`${SERVICE_ROUTE_PREFIX}/payment/history`,
    delayMiddleware(300),
    authMiddleware(),
    paymentController.getPaymentHistory
  );
  app.get(`${SERVICE_ROUTE_PREFIX}/payment/quote`,
    delayMiddleware(300),
    authMiddleware(),
    ...quoteMiddleware,
    paymentController.getPaymentQuote
  );

  app.post(`${SERVICE_ROUTE_PREFIX}/payment/submit-crypto-tx`,
    delayMiddleware(300),
    recaptchaMiddleware('submitCryptoTxHashAction'),
    authMiddleware(),
    ...payCryptoMiddleware,
    paymentController.submitCryptoTx
  );

  app.post(`${SERVICE_ROUTE_PREFIX}/payment/pay-fiat`,
    delayMiddleware(300),
    recaptchaMiddleware('payFiatAction'),
    authMiddleware(),
    ...payFiatMiddleware,
    paymentController.payFiat
  );
  app.get(`${SERVICE_ROUTE_PREFIX}/payment/confirm-fiat`,
    delayMiddleware(500),
    ...confirmFiatMiddleware,
    paymentController.confirmFiat
  );

  app.get(`${SERVICE_ROUTE_PREFIX}/reward/claimables`,
    delayMiddleware(500),
    authMiddleware(),
    rewardController.getClaimables
  );
  app.post(`${SERVICE_ROUTE_PREFIX}/reward/claim`,
    delayMiddleware(500),
    recaptchaMiddleware('claimRewardAction'),
    authMiddleware(),
    ...claimRewardMiddleware,
    rewardController.claimReward
  );
  app.use(`${SERVICE_ROUTE_PREFIX}/admin`,
    delayMiddleware(10),
    authMiddleware({ hasOneOfTheRoles: [ 'SUPER_ADMIN' ] }),
    /*authMiddleware({ wallets: [
      '0x10e0656d64204e6f59a78caa56d5f478088073b2'.toLowerCase(),
      '0x3cCA3799458Aa95d1934768D5c51139Ca8DFf1F4'.toLowerCase(),
      '0xbCd52DdfF575aB0896c7B67362081679Db7d48c3'.toLowerCase(),
    ]}),*/
    adminRoutes
  );

  app.get(`${SERVICE_ROUTE_PREFIX}/ticket/my-code`,
    delayMiddleware(500),
    authMiddleware(),
    ticketController.getMyCode
  );

  // handle all errors uniformly
  app.use(uniformErrorsMiddleware);

  await redisService.init();
  await dbService.init();
  await cmcService.init();
  await quoteService.init();
  await onChainService.init();
  await s3Service.init();
  await messagingService.init();
  await recaptchaService.init();
  await unzerService.init();
  await paymentService.init();
  await skepticService.init();
  await authService.init();
  await statisticsService.init();
  await ticketService.init();
  await rewardService.init();

  await profilesService.init();

  // NOTE: We don't wait for these steps
  tokensService.init();
  adminTokensService.init();
  quoteService.fillCache();
  paymentService.startTxStatusChecker();

  /*(async () => {
    for (let i = 1; i < 10000; i++) {
      console.log(`syncing token #${i} ...`);
      await adminTokensService.syncToken(i);
      await new Promise((r) => setTimeout(r, 2000));
    }
  })();*/

  process.on('unhandledRejection', (reason) => {
    getLogger().error('Unhandled promise rejection (non-fatal): ' + (reason?.message || reason));
  });

  app.listen(PORT, () => {
    getLogger().info(`"${process.env.NODE_ENV ?? 'production'}" engine is listening on http://0.0.0.0:${PORT}`);
  });
})();
