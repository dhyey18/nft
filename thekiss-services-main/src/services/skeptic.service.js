const axios = require('axios');
const { getLogger } = require('./logger.service');
const NodeCache = require( 'node-cache' );

let skepticAppOrigin;
let skepticServicesBaseURL;

const skepticApiSecret = 'K27hGYGpQpuAZa4ransp2cYjcGZR9y8923uquSAs';
const disableRecaptchaSecret = 'QgPy8tNhYNF8VCAZsgC2Pgezg4rr5BXqxWtavmCH';

const FIFTEEN_MIN_IN_SEC = 15 * 60;
const PROFILES_CACHE_KEY = 'skeptic-profiles';
const PROFILES_EMAILS_MAP_CACHE_KEY = 'skeptic-profiles-emailMap';

const profilesCache = new NodeCache( { stdTTL: FIFTEEN_MIN_IN_SEC, checkperiod: 0 } );

const init = async () => {
  skepticServicesBaseURL = process.env.SKEPTIC_SERVICES_BASE_URL;
  if (!skepticServicesBaseURL) {
    getLogger().error('SKEPTIC_SERVICES_BASE_URL is not set');
    process.exit(1);
  }
  skepticAppOrigin = process.env.SKEPTIC_APP_ORIGIN;
  if (!skepticAppOrigin) {
    getLogger().error('SKEPTIC_APP_ORIGIN is not set');
    process.exit(1);
  }
  getLogger().info('skeptic service initialized');
};

const getCryptoAddressByToken = (skepticToken) => {
  return new Promise((resolve, reject) => {
    // getLogger().debug(`Skeptic token: ${skepticToken}`);
    // getLogger().debug(`Skeptic app origin: ${skepticAppOrigin}`);
    axios
      .get(
        `${skepticServicesBaseURL}/auth/verify`, {
          headers: {
            'Origin': skepticAppOrigin,
            'X-Skeptic-Token': skepticToken,
          }
        }
      ).then((resp) => {
        // console.log(resp.data);
        resolve(resp.data);
      }).catch((error) => {
        getLogger().error(error);
        reject(error);
      });
  });
};

const getProfile = (skepticToken) => {
  return new Promise((resolve, reject) => {
    axios
      .get(
        `${skepticServicesBaseURL}/identity/self`, {
          headers: {
            'Origin': skepticAppOrigin,
            'X-Skeptic-Token': skepticToken,
          }
        }
      ).then((resp) => {
        // console.log(resp.data);
        resolve(resp.data);
      }).catch((error) => {
        getLogger().error(error);
        reject(error);
      });
  });
};

const updateProfile = (
  skepticToken,
  {
    title,
    firstName,
    middleName,
    lastName,
    includeInSearches,
    email
  }
) => {
  return new Promise((resolve, reject) => {
    const emptyFields = [];
    if (!title || title.length === 0) {
      emptyFields.push('title');
    }
    if (!firstName || firstName.length === 0) {
      emptyFields.push('first_name');
    }
    if (!middleName || middleName.length === 0) {
      emptyFields.push('middle_name');
    }
    if (!lastName || lastName.length === 0) {
      emptyFields.push('last_name');
    }
    axios
      .post(
        `${skepticServicesBaseURL}/identity/self`,
        {
          rc_token: 'dummy',
          identity: {
            title: title,
            first_name: firstName,
            middle_name: middleName,
            last_name: lastName,
            email: email,
            project_settings: {
              include_in_searches: includeInSearches ? 'true' : 'false',
            }
          }
        },
        {
          headers: {
            'Origin': skepticAppOrigin,
            'X-Skeptic-Token': skepticToken,
            'X-Disable-Recaptcha-Secret': disableRecaptchaSecret,
          }
        }
      ).then(async (/*resp*/) => {
        try {
          await deleteProfileFields(skepticToken, emptyFields);
          resolve();
        } catch (error) {
          getLogger().error(error);
          reject(error);
        }
      }).catch((error) => {
        getLogger().error(error);
        reject(error);
      });
  });
};

const deleteProfileFields = (
  skepticToken,
  fields
) => {
  return new Promise((resolve, reject) => {
    if (fields.length === 0) {
      resolve();
      return;
    }
    axios
      .delete(
        `${skepticServicesBaseURL}/identity/self`, {
          data: {
            rc_token: 'dummy',
            fields,
          },
          headers: {
            'Origin': skepticAppOrigin,
            'X-Skeptic-Token': skepticToken,
            'X-Disable-Recaptcha-Secret': disableRecaptchaSecret,
          }
        }
      ).then((/*resp*/) => {
        resolve();
      }).catch((error) => {
        getLogger().error(error);
        reject(error);
      });
  });
};

const searchTFML = (
  queries,
) => {
  return new Promise((resolve, reject) => {
    axios
      .post(
        `${skepticServicesBaseURL}/identity/search/tfml`,
        {
          rc_token: 'dummy',
          queries,
        },
        {
          headers: {
            'Origin': skepticAppOrigin,
            'X-Skeptic-Api-Secret': skepticApiSecret,
            'X-Disable-Recaptcha-Secret': disableRecaptchaSecret,
          }
        }
      ).then(async (resp) => {
        resolve(resp.data);
      }).catch((error) => {
        getLogger().error(error);
        reject(error);
      });
  });
};

const searchReferralCode = (referralCode) => {
  return new Promise((resolve, reject) => {
    axios
      .post(
        `${skepticServicesBaseURL}/identity/search/referral`,
        {
          rc_token: 'dummy',
          referral_code: referralCode,
        },
        {
          headers: {
            'Origin': skepticAppOrigin,
            'X-Skeptic-Api-Secret': skepticApiSecret,
            'X-Disable-Recaptcha-Secret': disableRecaptchaSecret,
          }
        }
      ).then(async (resp) => {
        resolve(resp.data);
      }).catch((error) => {
        getLogger().error(error);
        reject(error);
      });
  });
};

const getReportOfAllProfiles = () => {
  return new Promise((resolve, reject) => {
    const profiles = profilesCache.get(PROFILES_CACHE_KEY);
    if (profiles) {
      resolve(profiles);
      return;
    }
    axios
      .get(
        `${skepticServicesBaseURL}/reports/profiles/all`,
        {
          headers: {
            'Origin': skepticAppOrigin,
            'X-Skeptic-Api-Secret': skepticApiSecret,
          }
        }
      ).then(async (resp) => {
        const profiles = resp.data;
        const emailsMap = {};
        profiles.forEach((profile) => {
          if (profile.email && profile.email.length > 0) {
            emailsMap[profile.crypto_addresses[0].address.toLowerCase()] = profile.email;
          }
        });
        profilesCache.set(PROFILES_CACHE_KEY, profiles);
        profilesCache.set(PROFILES_EMAILS_MAP_CACHE_KEY, emailsMap);
        getLogger().info('profiles and emails map are populated');
        resolve(profiles);
      }).catch(async (error) => {
        getLogger().error(error);
        getLogger().info('waiting for 1 min ...');
        await new Promise((r) => setTimeout(r, 60 * 1000));
        reject(error);
      });
  });
};

const getAddressById = (id) => {
  return new Promise((resolve, reject) => {
    axios
      .get(
        `${skepticServicesBaseURL}/postal/address/${id}`,
        {
          headers: {
            'Origin': skepticAppOrigin,
            'X-Skeptic-Api-Secret': skepticApiSecret,
          }
        }
      ).then(async (resp) => {
        resolve(resp.data);
      }).catch((error) => {
        getLogger().error(error);
        reject(error);
      });
  });
};

const skepticService = {
  init,
  getCryptoAddressByToken,
  getProfile,
  updateProfile,
  deleteProfileFields,
  searchTFML,
  searchReferralCode,
  getReportOfAllProfiles,
  getAddressById,

  PROFILES_CACHE_KEY,
  PROFILES_EMAILS_MAP_CACHE_KEY,
  profilesCache,
};

module.exports = skepticService;
