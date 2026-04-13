const ObjectId = require('mongodb').ObjectID;
const { now, sanitizeCryptoAddress, getReferralCode } = require('../utils');
const { USER_ROLE } = require('../constants/roles');
const { service: mongo } = require('../mongo/service');

const _trimIdentity = (identity) => {
  identity._id = undefined;
  identity.credentials = undefined;
  identity.lastUpdateTs = undefined;
  identity.insertTs = undefined;
  identity._projectId = undefined;
  identity.projectId = undefined;
  if (identity.projectSettings) {
    if (Array.isArray(identity.projectSettings)) {
      identity.projectSettings.forEach((ps) => {
        ps._projectId = undefined;
      });
    } else {
      identity.projectSettings._projectId = undefined;
    }
  }
};

const _searchReferral = (ids, projectId, referralCode) =>
  new Promise((resolve, reject) => {
    ids.find({
      'projectSettings._projectId': projectId,
      'projectSettings.referralCode': referralCode,
    }).toArray((error, identities) => {
      if (error) {
        reject(error);
        return;
      }
      if (identities.length === 0) {
        resolve();
        return;
      }
      if (identities.length !== 1) {
        reject(`invalid nr of identities returned: ${identities.length}`);
        return;
      }
      const identity = identities[0];
      const ps =
        identity.projectSettings ?
          identity.projectSettings.filter(
            ps => ps._projectId.toHexString() === projectId.toHexString()) :
          [];
      identity.projectSettings = !ps || ps.length === 0 ? {} : ps[0];
      resolve(identity);
    });
  });

const _getUniqueReferralCode = async (ids, projectId) => {
  for (let counter = 1; counter <= 5; counter++) {
    const candidateReferralCode = getReferralCode();
    const identity = await _searchReferral(ids, projectId, candidateReferralCode);
    if (!identity) {
      return candidateReferralCode;
    }
  }
  throw 'could not find a unique referral code in 5 tries';
};

const findIdentityById = (id, projectId) =>
  new Promise((resolve, /*reject*/) => {
    mongo.txCollection('identities', async (client, session, identities) => {
      const identity = await identities.findOne(
        {
          _id: new ObjectId(id)
        }
      );
      const ps =
        identity.projectSettings ?
          identity.projectSettings.filter(ps => ps._projectId.toHexString() === projectId.toHexString()) :
          [];
      identity.projectSettings = !ps || ps.length === 0 ? {} : ps[0];
      resolve(identity);
    });
  });

const updateIdentityProfileInfoById = (id, app, newIdentity) =>
  new Promise((resolve, reject) => {
    const isSet = (str) => {
      return str && str.length > 0;
    };
    const nowTs = now();
    mongo.tx(async (client, session, fns) => {
      const ids = fns.getCollection('identities');
      const identity = await ids.findOne(
        {
          _id: new ObjectId(id)
        }
      );
      const setObject = {};
      setObject.lastUpdateTs = nowTs;
      if (!isSet(identity.username) && isSet(newIdentity.username)) {
        setObject.username = newIdentity.username;
      }
      if (isSet(newIdentity.title)) {
        setObject.title = newIdentity.title;
      }
      if (isSet(newIdentity.firstName)) {
        setObject.firstName = newIdentity.firstName;
      }
      if (isSet(newIdentity.middleName)) {
        setObject.middleName = newIdentity.middleName;
      }
      if (isSet(newIdentity.lastName)) {
        setObject.lastName = newIdentity.lastName;
      }
      if (isSet(newIdentity.phone)) {
        setObject.phone = newIdentity.phone;
      }
      if (isSet(newIdentity.email) && (!identity.email || identity.email.toLowerCase() !== newIdentity.email.toLowerCase())) {
        setObject.email = newIdentity.email.toLowerCase();
        setObject.emailVerified = false;
      }
      if (isSet(newIdentity.mobile) && (!identity.mobile || identity.mobile.toLowerCase() !== newIdentity.mobile.toLowerCase())) {
        setObject.mobile = newIdentity.mobile.toLowerCase();
        setObject.mobileVerified = false;
      }
      if (isSet(newIdentity.avatar)) {
        if (newIdentity.avatar === 'DELETE_AVATAR') {
          setObject.avatar = 'NO_AVATAR';
        } else {
          setObject.avatar = newIdentity.avatar;
        }
      }
      if (isSet(newIdentity.bio)) {
        setObject.bio = newIdentity.bio;
      }
      if (isSet(newIdentity.links)) {
        setObject.links = newIdentity.links;
      }
      if (isSet(newIdentity.socialMediaAccounts)) {
        setObject.socialMediaAccounts = newIdentity.socialMediaAccounts;
      }
      const defaultProjectSettings = {
        _projectId: app.project._id,
        includeInSearches: 'notSet',
        has2faEnabled: 'notSet',
        emailMarketingAllowed: 'notSet',
        mobileMarketingAllowed: 'notSet',
        suspended: false,
        deactivated: false,
        canGrantRole: false,
        roles: [ USER_ROLE ],
      };
      {
        setObject.projectSettings = identity.projectSettings || [ defaultProjectSettings ];
        const filteredProjectSettings =
          setObject.projectSettings.filter(
            item => item._projectId.toHexString() === app._projectId.toHexString());
        if (!filteredProjectSettings.length) {
          setObject.projectSettings.push(defaultProjectSettings);
        }
        const projectSettings =
          setObject.projectSettings.filter(
            item => item._projectId.toHexString() === app._projectId.toHexString())[0];
        if (newIdentity.projectSettings && projectSettings) {
          projectSettings.includeInSearches = newIdentity.projectSettings.includeInSearches;
          projectSettings.emailMarketingAllowed = newIdentity.projectSettings.emailMarketingAllowed;
          projectSettings.mobileMarketingAllowed = newIdentity.projectSettings.mobileMarketingAllowed;
        }
        if (!projectSettings.referralCode || projectSettings.referralCode.length === 0) {
          projectSettings.referralCode = (await _getUniqueReferralCode(ids, app.project._id));
        }
      }
      try {
        await ids.updateOne(
          {
            _id: new ObjectId(id),
          },
          {
            $set: setObject,
          }
        );
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  });

const upsertIdentityByCryptoAddress = (app, cryptoAddress) =>
  new Promise((resolve, reject) => {
    cryptoAddress = sanitizeCryptoAddress(cryptoAddress);
    const nowTs = now();
    mongo.tx(async (client, session, fns) => {
      const ids = fns.getCollection('identities');
      try {
        await ids.updateOne(
          {
            'cryptoAddresses.address': cryptoAddress.address,
            'cryptoAddresses.chain': cryptoAddress.chain,
          },
          {
            $set: {
              lastLoginTs: now(),
              lastUpdateTs: now(),
            },
            $setOnInsert: {
              insertTs: nowTs,
              credentials: [],
              cryptoAddresses: [
                {
                  address: cryptoAddress.address,
                  chain: 'ethereum',
                  type: 'account',
                },
                {
                  address: cryptoAddress.address,
                  chain: 'polygon',
                  type: 'account',
                },
                {
                  address: cryptoAddress.address,
                  chain: 'telos',
                  type: 'account',
                },
              ],
              avatar: 'NO_AVATAR',
              postal: {
                addresses: [],
              },
            },
          },
          {
            upsert: true,
          },
        );
        const identity = await ids.findOne(
          {
            'cryptoAddresses.address': cryptoAddress.address,
            'cryptoAddresses.chain': cryptoAddress.chain,
          }
        );
        if (!identity.projectSettings) {
          identity.projectSettings = [];
        }
        if (identity.projectSettings.map((ps) => ps._projectId.toHexString())
          .indexOf(app.project._id.toHexString()) === -1) {
          await ids.updateOne(
            {
              'cryptoAddresses.address': cryptoAddress.address,
              'cryptoAddresses.chain': cryptoAddress.chain,
            },
            {
              $push: {
                projectSettings: {
                  _projectId: app.project._id,
                  includeInSearches: 'notSet',
                  has2faEnabled: 'notSet',
                  emailMarketingAllowed: 'notSet',
                  mobileMarketingAllowed: 'notSet',
                  suspended: false,
                  deactivated: false,
                  canGrantRole: false,
                  referralCode: (await _getUniqueReferralCode(ids, app.project._id)),
                  roles: [ USER_ROLE ],
                }
              }
            }
          );
        }
        const identity2 = await ids.findOne(
          {
            'cryptoAddresses.address': cryptoAddress.address,
            'cryptoAddresses.chain': cryptoAddress.chain,
          }
        );
        resolve(identity2);
      } catch (err) {
        reject(err);
      }
    });
  });

const verifyEmail = (id) =>
  new Promise((resolve, reject) => {
    const nowTs = now();
    mongo.tx(async (client, session, fns) => {
      const setObject = {};
      setObject.lastUpdateTs = nowTs;
      setObject.emailVerified = true;
      const ids = fns.getCollection('identities');
      try {
        await ids.updateOne(
          {
            _id: new ObjectId(id),
          },
          {
            $set: setObject,
          }
        );
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  });

const deleteIdentityFieldsById = async (id, fieldsToDelete) =>
  new Promise((resolve, reject) => {
    const nowTs = now();
    mongo.tx(async (client, session, fns) => {
      const ids = fns.getCollection('identities');
      const setObject = {};
      setObject.lastUpdateTs = nowTs;
      const unsetObject = {};
      fieldsToDelete.forEach((field) => {
        unsetObject[field] = '';
        if (field === 'email') {
          unsetObject.emailVerified = '';
        } else if (field === 'mobile') {
          unsetObject.mobileVerified = '';
        }
      });
      try {
        await ids.updateOne(
          {
            _id: new ObjectId(id),
          },
          {
            $set: setObject,
            $unset: unsetObject,
          }
        );
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  });

const searchTFML = (projectId, queries) =>
  new Promise((resolve, reject) => {
    mongo.txCollection('identities', async (client, session, ids) => {
      const promises = queries.slice(0, 5).map((query) => {
        return new Promise((resolve2) => {
          ids.find({
            $or: [
              { title      : { $regex: query, $options: 'i' } },
              { firstName  : { $regex: query, $options: 'i' } },
              { middleName : { $regex: query, $options: 'i' } },
              { lastName   : { $regex: query, $options: 'i' } },
            ],
          }).toArray((error, identities) => {
            if (error) {
              reject(error);
              return;
            }
            if (identities.length === 0) {
              resolve2([]);
              return;
            }
            const modifiedIdentities = identities.map((identity) => {
              const ps =
                identity.projectSettings ?
                  identity.projectSettings.filter(
                    ps => ps._projectId.toHexString() === projectId.toHexString()) :
                  [];
              identity.projectSettings = !ps || ps.length === 0 ? {} : ps[0];
              return identity;
            });
            resolve2(modifiedIdentities);
          });
        });
      });
      Promise.all(promises).then(
        (identityBatches) => resolve(identityBatches.flatMap(x => x))).catch(reject);
    });
  });

const searchReferral = (projectId, referralCode) =>
  new Promise((resolve, reject) => {
    mongo.txCollection('identities', async (client, session, ids) => {
      _searchReferral(ids, projectId, referralCode).then(resolve).catch(reject);
    });
  });

const getAllProfiles = (projectId) =>
  new Promise((resolve, reject) => {
    mongo.txCollection('identities', async (client, session, ids) => {
      await ids.find(
        {
          'projectSettings._projectId': new ObjectId(projectId),
        }
      ).toArray((error, rows) => {
        if (error) {
          reject(error);
          return;
        }
        resolve(
          rows
            .filter((row) => row.email?.length > 0)
            .map((row) => {
              // console.log(row);
              // console.log(projectId);
              const projectSettings =
                row.projectSettings.filter(
                  item => item._projectId.toHexString() === projectId.toHexString())[0];
              return {
                email: row.email.toLowerCase(),
                marketingAllowed: projectSettings.emailMarketingAllowed === 'true',
                emailVerified: row.emailVerified,
                cryptoAddresses: row.cryptoAddresses,
                firstName: row.firstName,
                middleName: row.middleName,
                lastName: row.lastName,
                postal: row.postal,
                phone: row.phone,
                mobile: row.mobile,
              };
            })
            .filter((row, index, s) => s.indexOf(row) === index)
            .sort((a, b) => a.email > b.email ? 1 : -1)
        );
      });
    });
  });

const getMarketingAllowedEmails = (projectId) =>
  new Promise((resolve, reject) => {
    mongo.txCollection('identities', async (client, session, ids) => {
      await ids.find(
        {
          'projectSettings._projectId': new ObjectId(projectId),
          'projectSettings.emailMarketingAllowed': 'true',
          'emailVerified': true,
        }
      ).toArray((error, rows) => {
        if (error) {
          reject(error);
          return;
        }
        resolve(
          rows
            .filter((row) => row.email?.length > 0)
            .map((row) => {
              return {
                email: row.email.toLowerCase(),
                cryptoAddresses: row.cryptoAddresses,
              };
            })
            .filter((row, index, s) => s.indexOf(row) === index)
            .sort((a, b) => a.email > b.email ? 1 : -1)
        );
      });
    });
  });

module.exports = {
  dao: {
    _trimIdentity,
    findIdentityById,
    updateIdentityProfileInfoById,
    upsertIdentityByCryptoAddress,
    verifyEmail,
    deleteIdentityFieldsById,
    searchTFML,
    searchReferral,
    getAllProfiles,
    getMarketingAllowedEmails,
  }
};
