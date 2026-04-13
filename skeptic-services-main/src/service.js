require('dotenv').config();

const bodyParser = require('body-parser');
const cors = require('cors');

const logger = require('./logger');
const envCors = require('./modules/common/envCors');

const { service: mongo } = require('./modules/common/mongo/service');
const { service: redis } = require('./modules/common/redis/service');
const { service: recaptcha } = require('./modules/common/recaptcha/service');
const { service: messaging } = require('./modules/common/messaging/service');
const { service: auth } = require('./modules/auth/service');
const { service: identity } = require('./modules/identity/service');
const { service: onchainService } = require('./modules/common/onchain/service');
const { service: postalService } = require('./modules/postal/service');
const { service: reportsService } = require('./modules/reports/service');

const express = require('express');
const { router: authRouter } = require('./modules/auth/router');
const { router: identityRouter } = require('./modules/identity/router');
const { router: kycRouter } = require('./modules/kyc/router');
const { router: miscRouter } = require('./modules/misc/router');
const { router: postalRouter } = require('./modules/postal/router');
const { router: reportsRouter } = require('./modules/reports/router');

const swaggerUI = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');
const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'REST API',
      version: 'v1',
      description: 'Skeptic'
    },
    server: [
      {
        url: 'http://localhost:8080/skeptic/v1'
      }
    ],
  },
  apis: ['./src/**/*.js']
};
const specs = swaggerJsDoc(options);

const app = express();
app.set('json spaces', 0);
app.use(bodyParser.json({limit: '300kb'}));
app.use(express.json());

const corsConfig = envCors.readConfig();
logger.info(corsConfig);

app.use(cors({
  origin: corsConfig.allowedOrigin.split(','),
  methods: corsConfig.allowedMethods,
  allowedHeaders: corsConfig.allowedHeaders,
  credentials: corsConfig.allowCreds
}));
app.use(`${process.env.SKEPTIC_SERVICES_BASE_URL}/api-docs`, swaggerUI.serve, swaggerUI.setup(specs));
app.use(`${process.env.SKEPTIC_SERVICES_BASE_URL}/auth`, authRouter);
app.use(`${process.env.SKEPTIC_SERVICES_BASE_URL}/identity`, identityRouter);
app.use(`${process.env.SKEPTIC_SERVICES_BASE_URL}/kyc`, kycRouter);
app.use(`${process.env.SKEPTIC_SERVICES_BASE_URL}/misc`, miscRouter);
app.use(`${process.env.SKEPTIC_SERVICES_BASE_URL}/postal`, postalRouter);
app.use(`${process.env.SKEPTIC_SERVICES_BASE_URL}/reports`, reportsRouter);

(async () => {
  await mongo.init();
  await redis.init();
  await recaptcha.init();
  await auth.init();
  await identity.init();
  await messaging.init();
  await onchainService.init();
  await postalService.init();
  await reportsService.init();

  app.listen(8080, () => {
    logger.info('skeptic services rest interface is listening on http://0.0.0.0:8080');
  });
})();
