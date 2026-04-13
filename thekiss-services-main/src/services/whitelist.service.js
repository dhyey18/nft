const dbService = require('./db.service');
const skepticService = require('./skeptic.service');
const messagingService = require('./messaging.service');

const getEmailAndDesiredNrDrops = (token, address) => {
  return new Promise((resolve) => {
    dbService.tx(async (client) => {
      address = address.toLowerCase();
      let desired_nr_drops = -1;
      let candidates = await client.query(
        'SELECT * FROM candidates WHERE wallet_address = $1',
        [address]
      );
      if (candidates.rows.length > 0) {
        desired_nr_drops = candidates.rows[0].desired_nr_drops;
      }
      const profile = await skepticService.getProfile(token);
      resolve({
        email: profile.email,
        email_verified: profile.email_verified,
        desired_nr_drops: desired_nr_drops,
        referral_code: profile.project_settings.referral_code,
      });
    });
  });
};

const setEmailIfNotSet = async (token, address, email) => {
  let profile = await skepticService.getProfile(token);
  if (!profile.email || !profile.email_verified) {
    await skepticService.updateProfile(token, {
      email,
      email_verified: false,
    });
  }
};

const updateDesiredNrDrops = (token, address, desiredNrDrops, ignoreEmailVerification) => {
  return new Promise((resolve, reject) => {
    dbService.tx(async (client) => {
      address = address.toLowerCase();
      const nowTs = Math.round(Date.now() / 1000);
      const profile = await skepticService.getProfile(token);
      if (!ignoreEmailVerification && (!profile.email || !profile.email_verified)) {
        const error = new Error('Email is not set or verified');
        error.statue = 422;
        reject(error);
        return;
      }
      // TODO(kam): include chain in the following query
      let candidates = await client.query(
        'SELECT * FROM candidates WHERE wallet_address = $1',
        [address]
      );
      if (candidates.rows.length === 0) {
        await client.query(
          `
            INSERT INTO candidates (
              wallet_address,
              chain,
              desired_nr_drops,
              selected,
              insert_ts,
              last_update_ts
            ) VALUES (
              $1,
              $2,
              $3,
              false,
              $4,
              $5
            )
          `,
          [
            address,
            process.env.CHAIN,
            desiredNrDrops,
            nowTs,
            nowTs,
          ]
        );
      } else {
        await client.query(
          `
            UPDATE candidates SET
            desired_nr_drops = $1,
            last_update_ts = $2
            WHERE wallet_address = $3
          `,
          [
            desiredNrDrops,
            nowTs,
            address,
          ]
        );
      }
      resolve();
      await messagingService.sendTemplatedEmail({
        from: 'The Kiss NFT Support <support@thekiss.art>',
        tos: [
          profile.email
        ],
        template: 'YouSuccessfullyRegisteredToOurWhitelist',
        data: {},
      });
    });
  });
};

const getProfileInfo = async (token) => {
  let profile = await skepticService.getProfile(token);
  return {
    title: profile.title,
    first_name: profile.first_name,
    middle_name: profile.middle_name,
    last_name: profile.last_name,
    include_in_searches: profile.project_settings.include_in_searches,
    referral_code: profile.project_settings.referral_code,
  };
};

const setProfileInfo = (token, setObject) => skepticService.updateProfile(token, setObject);

const whitelistService = {
  getEmailAndDesiredNrDrops,
  setEmailIfNotSet,
  updateDesiredNrDrops,
  getProfileInfo,
  setProfileInfo,
};

module.exports = whitelistService;
