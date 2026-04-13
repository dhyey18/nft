const authService = require('../services/auth.service');
const skepticServices = require('../services/skeptic.service');
const { getLogger } = require('../services/logger.service');

const createAuthError = (message = 'Not authorized') => {
  const err = new Error(message);
  err.status = 401;
  return err;
};

const authMiddleware = (options) =>
  async (req, res, next) => {
    const authToken = req.get('X-Skeptic-Token') ?? req.query?.skeptic_token;
    if (!authToken) {
      if (options?.anonymAllowed === true) {
        return next();
      }
      return next(createAuthError());
    }
    try {
      const walletAddress = await authService.getAddress(authToken);
      if (!walletAddress) {
        return next(createAuthError());
      }
      let roles = [];
      if (options) {
        if (options.wallets && !~options.wallets.indexOf(walletAddress.toLowerCase())) {
          return next(createAuthError());
        }
        if (options.hasOneOfTheRoles) {
          const profile = await skepticServices.getProfile(authToken);
          roles = profile?.project_settings?.roles ?? [];
          if (!options.hasOneOfTheRoles.some(
            role => profile?.project_settings?.roles?.includes(role))) {
            return next(createAuthError());
          }
        }
      }
      req.session = {
        authToken,
        walletAddress,
        roles
      };
      next();
    } catch (err) {
      console.log('stack trace, auth error: ', err.stack);
      getLogger().error(err);
      return next(createAuthError());
    }
  };

module.exports = authMiddleware;
