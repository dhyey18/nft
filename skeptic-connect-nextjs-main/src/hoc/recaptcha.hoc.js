export const withRecaptcha =
  (action, cb) =>
  (...args) =>
    new Promise((resolve, reject) => {
      window.grecaptcha.enterprise.ready(() => {
        window.grecaptcha.enterprise
          .execute(window.rcSiteKey, {
            action
          })
          .then((token) => {
            cb(token, ...args)
              .then(resolve)
              .catch(reject)
          })
          .catch((err) => {
            reject(err)
          })
      })
    })
