const { RecaptchaEnterpriseServiceClient } = require('@google-cloud/recaptcha-enterprise');

const { getLogger } = require('./logger.service');

let rcClient;

let projectId;
let siteKey;
let clientEmail;
let privateKey;

let disableRecaptcha;

const init = async () => {

  disableRecaptcha = process.env.DISABLE_RECAPTCHA;
  if (disableRecaptcha) {
    getLogger().warn('[WARNING] recaptcha is disabled — skipping initialization');
    return;
  }

  projectId = process.env.RECAPTCHA_PROJECT_ID;
  siteKey = process.env.RECAPTCHA_SITE_KEY;
  clientEmail = process.env.RECAPTCHA_CLIENT_EMAIL;
  privateKey = process.env.RECAPTCHA_PRIVATE_KEY;
  if (!projectId) {
    getLogger().error('RECAPTCHA_PROJECT_ID is not set');
    process.exit(1);
  }
  if (!siteKey) {
    getLogger().error('RECAPTCHA_SITE_KEY is not set');
    process.exit(1);
  }
  if (!clientEmail) {
    getLogger().error('RECAPTCHA_CLIENT_EMAIL is not set');
    process.exit(1);
  }
  if (!privateKey) {
    getLogger().error('RECAPTCHA_PRIVATE_KEY is not set');
    process.exit(1);
  }

  rcClient = new RecaptchaEnterpriseServiceClient({
    credentials: {
      client_email: clientEmail,
      private_key: privateKey.replace(/\\n/gm, '\n')
    },
    projectId: projectId,
  });

  await rcClient.initialize();
  getLogger().info('recaptcha service initialized');
};

const disabled = () => {
  return disableRecaptcha;
};

const assess = async (rcToken, expectedAction, successCb, errorCb) => {
  if (disableRecaptcha) {
    await successCb();
    return;
  }
  try {
    const projectPath = rcClient.projectPath(projectId);
    const request = ({
      assessment: {
        event: {
          token: rcToken,
          siteKey: siteKey,
        },
      },
      parent: projectPath,
    });
    const [ response ] = await rcClient.createAssessment(request);
    // getLogger().verbose(response);
    if (!response.tokenProperties) {
      await errorCb('token is not set');
      return;
    }
    if (!response.tokenProperties.valid) {
      await errorCb(`token is not valid: ${rcToken}`);
      return;
    }
    if (response.tokenProperties.action !== expectedAction) {
      await errorCb(`expection action is '${expectedAction}' but detected action is '${response.tokenProperties.action}'`);
      return;
    }
    if (!response.riskAnalysis) {
      await errorCb('risk analysis is not found');
      return;
    }
    if (response.riskAnalysis.score < 0.65) {
      await errorCb(`poor score of '${response.riskAnalysis.score}'`);
      return;
    }
    await successCb();
  } catch (e) {
    await errorCb(e);
  }
};

const recaptchaService = {
  disabled,
  init,
  assess,
};

module.exports = recaptchaService;
