const skepticService = require('../../services/skeptic.service');
const { getLogger } = require('../../services/logger.service');

let cachedProfiles;
let lastProfilesUpdateTs;

const init = async () => {
  cachedProfiles = [];
  lastProfilesUpdateTs = 0;
  getLogger().info('profiles (admin) service initialized');
};

const getProfilesCount = async () => {
  const profiles = await getProfiles();
  return profiles.length;
};

const getProfiles = async () => {
  const nowTs = Date.now() / 1000;
  if (nowTs - lastProfilesUpdateTs > 300) {
    let continueFetching = true;
    while (continueFetching) {
      try {
        const profiles = await skepticService.getReportOfAllProfiles();
        lastProfilesUpdateTs = nowTs;
        cachedProfiles = profiles;
        continueFetching = false; // do we need this?
        return cachedProfiles;
      } catch (e) {
        getLogger().warn('fetching profiles failed');
        getLogger().warn(e);
        getLogger().warn('retrying again ...');
        await new Promise((r) => setTimeout(r, 60 * 1000));
      }
    }
  } else {
    return cachedProfiles;
  }
};

module.exports = {
  init,
  getProfiles,
  getProfilesCount,
};
