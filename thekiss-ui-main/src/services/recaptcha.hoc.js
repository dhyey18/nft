export const withRecaptcha =
  (action, cb) =>
  (...args) =>
    new Promise((resolve, reject) => {
      window.grecaptcha.enterprise.ready(() => {
        window.grecaptcha.enterprise
          .execute(window.rcSiteKey, {
            action,
          })
          .then((token) => {
            resolve(cb(token, ...args));
          })
          .catch((err) => {
            reject(err);
          });
      });
    });
