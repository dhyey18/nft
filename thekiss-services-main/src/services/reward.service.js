const { getLogger } = require('./logger.service');
const dbService = require('./db.service');
const skepticService = require('./skeptic.service');

const init = async () => {
  getLogger().info('reward service initialized');
};

const _getNrReferrals = async (client, profile) => {
  let result = await client.query(
    `
      SELECT quote
      FROM payments
      WHERE referral_code = $1 AND
            fiat_status = 2
    `,
    [
      profile.project_settings.referral_code,
    ]
  );
  let nrReferrals = 0;
  result.rows.forEach((row) => {
    const quote = JSON.parse(row.quote);
    nrReferrals += parseInt(quote.nr_drops_to_pay_for);
  });
  return nrReferrals;
};

const getClaimables = async (token, address) => {
  return new Promise((resolve) => {
    dbService.tx(async (client) => {
      const profile = await skepticService.getProfile(token);
      if (!profile) {
        throw {
          status: 401,
          message: 'profile could not be read',
        };
      }
      let nrReferrals = await _getNrReferrals(client, profile);
      let result = await client.query('SELECT * FROM reward_defs WHERE active = TRUE ORDER BY code', []);
      const rewardDefs = result.rows;
      const rewards = rewardDefs.map(async (rewardDef) => {
        if (!rewardDef.claimable) {
          return {
            ...rewardDef,
            can_be_claimed: false,
            already_claimed: false,
            claim_info: {},
          };
        } else if (rewardDef.procedure === 'nrOfReferralsGreaterOrEqualThan') {
          const argNrReferrals = parseInt(rewardDef.args);
          if (nrReferrals < argNrReferrals) {
            return {
              ...rewardDef,
              can_be_claimed: false,
              already_claimed: false,
              claim_info: {},
            };
          } else {
            let result = await client.query(
              `
                SELECT *
                FROM reward_claims
                WHERE wallet_address = $1 AND
                      reward_code = $2
              `,
              [
                address.toLowerCase(),
                rewardDef.code.toLowerCase(),
              ]
            );
            if (result.rows.length > 0) {
              return {
                ...rewardDef,
                can_be_claimed: false,
                already_claimed: true,
                claim_info: result.rows[0],
              };
            } else {
              return {
                ...rewardDef,
                can_be_claimed: true,
                already_claimed: false,
                claim_info: {},
              };
            }
          }
        } else {
          return {
            ...rewardDef,
            can_be_claimed: false,
            already_claimed: false,
            claim_info: {},
          };
        }
      });
      resolve({
        nr_referrals: nrReferrals,
        rewards: await Promise.all(rewards),
      });
    });
  });
};

const claimReward = async (token, address, rewardCode, postalAddressId) => {
  return new Promise((resolve, reject) => {
    const nowTs = Math.round(Date.now() / 1000);
    dbService.tx(async (client) => {
      const profile = await skepticService.getProfile(token);
      if (!profile) {
        reject({
          status: 401,
          message: 'profile could not be read',
        });
        return;
      }
      if (!(profile.postal?.addresses?.filter((address) => address.id === postalAddressId).length > 0)) {
        reject({
          status: 400,
          message: 'invalid postal address id',
        });
        return;
      }
      let nrReferrals = await _getNrReferrals(client, profile);
      let result = await client.query(
        'SELECT * FROM reward_defs WHERE active = TRUE AND code = $1', [rewardCode]);
      if (result.rows.length !== 1) {
        reject({
          status: 400,
          message: 'invalid reward code',
        });
        return;
      }
      const rewardDef = result.rows[0];
      if (!rewardDef.claimable) {
        console.log(rewardDef);
        reject({
          status: 400,
          message: 'reward is not claimable',
        });
        return;
      }
      if (rewardDef.procedure !== 'nrOfReferralsGreaterOrEqualThan') {
        console.log(rewardDef);
        reject({
          status: 400,
          message: 'invalid reward procedure',
        });
        return;
      }
      const argNrReferrals = parseInt(rewardDef.args);
      if (nrReferrals < argNrReferrals) {
        console.log(rewardDef);
        console.log('number of referrals: ' + nrReferrals);
        reject({
          status: 400,
          message: 'not enough referrals',
        });
        return;
      }
      try {
        await client.query(
          `
            INSERT INTO reward_claims (
              reward_code,
              wallet_address,
              postal_address_id,
              status,
              logs,
              insert_ts,
              last_update_ts
            ) VALUES (
              $1,
              $2,
              $3,
              'claimed',
              '{"${nowTs}:Claimed the reward"}',
              $4,
              $5
            );
          `,
          [
            rewardCode,
            address,
            postalAddressId,
            nowTs,
            nowTs
          ]);
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  });
};

exports.init = init;
exports.getClaimables = getClaimables;
exports.claimReward = claimReward;
