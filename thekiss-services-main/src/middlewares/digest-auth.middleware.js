const auth = require('http-auth');
const utils = require('http-auth/src/auth/utils');

const REALM = 'STATISTICS_AREA';

const digestAuthMiddleware = (userPassArray) => {

  const digest = auth.digest(
    { realm: REALM },
    (username, callback) => {
      const claimedUserPass = userPassArray.filter(userPass => username === userPass.user);
      if (!claimedUserPass.length) {
        return callback();
      }
      const [{user, pass}] = claimedUserPass;
      callback(utils.md5(`${user}:${REALM}:${pass}`));
    }
  );

  return (req, res, next) => {
    digest.check(() => {
      next();
    })(req, res);
  };
};

module.exports = digestAuthMiddleware;
