const ObjectId = require('mongodb').ObjectID;
const { now, getRandomString } = require('../utils');
const { service: mongo } = require('../mongo/service');

const _makeAddressesNonDefault = async (ids, identityId) => {
  await ids.updateMany(
    {
      _id: new ObjectId(identityId),
    },
    {
      $set: { 'postal.addresses.$[].isDefault': false },
    },
  );
};

const addPostalAddress = (identityId, address) =>
  new Promise((resolve, reject) => {
    const nowTs = now();
    mongo.tx(async (client, session, fns) => {
      address.id = getRandomString(12);
      delete address.verification;
      const ids = fns.getCollection('identities');
      let identity = await ids.findOne({ _id: new ObjectId(identityId) });
      const setObject = {};
      setObject.lastUpdateTs = nowTs;
      if (!identity.postal) {
        identity.postal = {};
      }
      if (!identity.postal.addresses) {
        identity.postal.addresses = [];
      }
      if (identity.postal.addresses.length === 0) {
        address.isDefault = true;
      } else if (address.isDefault === true) {
        await _makeAddressesNonDefault(ids, identityId);
        // refresh the identity object
        identity = await ids.findOne({ _id: new ObjectId(identityId) });
        address.isDefault = true;
      }
      identity.postal.addresses.push(address);
      setObject.postal = identity.postal;
      try {
        await ids.updateOne(
          {
            _id: new ObjectId(identityId),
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

const updatePostalAddress = (identityId, address) =>
  new Promise((resolve, reject) => {
    const nowTs = now();
    mongo.tx(async (client, session, fns) => {
      delete address.verification;
      const ids = fns.getCollection('identities');
      if (address.isDefault === true) {
        await _makeAddressesNonDefault(ids, identityId);
      }
      try {
        const result = await ids.updateOne(
          {
            _id: new ObjectId(identityId),
            'postal.addresses.id': address.id,
          },
          {
            $set: {
              lastUpdateTs: nowTs,
              'postal.addresses.$.isDefault': address.isDefault,
              'postal.addresses.$.name': address.name,
              /*'postal.addresses.$.fields.countryCode': address.fields.countryCode,
              'postal.addresses.$.fields.nameLine': address.fields.nameLine,
              'postal.addresses.$.fields.organizationalNameLine': address.fields.organizationalNameLine,
              'postal.addresses.$.fields.adminArea': address.fields.adminArea,
              'postal.addresses.$.fields.subAdminArea': address.fields.subAdminArea,
              'postal.addresses.$.fields.locality': address.fields.locality,
              'postal.addresses.$.fields.postalCode': address.fields.postalCode,
              'postal.addresses.$.fields.thoroughfare': address.fields.thoroughfare,
              'postal.addresses.$.fields.premise': address.fields.premise,
              'postal.addresses.$.fields.subPremise': address.fields.subPremise,*/
              'postal.addresses.$.fields': address.fields,
            },
          }
        );
        if (result.modifiedCount === 1) {
          resolve();
        } else {
          reject(result);
        }
      } catch (err) {
        reject(err);
      }
    });
  });

const deletePostalAddress = (identityId, addressId) =>
  new Promise((resolve, reject) => {
    const nowTs = now();
    mongo.tx(async (client, session, fns) => {
      const ids = fns.getCollection('identities');
      let identity = await ids.findOne({ _id: new ObjectId(identityId) });
      if (!identity.postal || !identity.postal.addresses) {
        resolve();
        return;
      }
      const filteredAddresses =
        identity.postal.addresses.filter((address) => address.id !== addressId);
      try {
        const result = await ids.updateOne(
          {
            _id: new ObjectId(identityId),
          },
          {
            $set: {
              lastUpdateTs: nowTs,
              'postal.addresses': filteredAddresses,
            },
          }
        );
        if (result.modifiedCount === 1) {
          resolve();
        } else {
          reject(result);
        }
      } catch (err) {
        reject(err);
      }
    });
  });

const getPostalAddresses = async (identityId) =>
  new Promise((resolve) => {
    mongo.tx(async (client, session, fns) => {
      const ids = fns.getCollection('identities');
      const identity = await ids.findOne(
        {
          _id: new ObjectId(identityId)
        }
      );
      resolve(identity?.postal?.addresses ? identity.postal.addresses : []);
    });
  });

const getPostalAddressById = async (addressId) =>
  new Promise((resolve) => {
    mongo.tx(async (client, session, fns) => {
      const ids = fns.getCollection('identities');
      const identity = await ids.findOne(
        {
          'postal.addresses.id': addressId,
        }
      );
      if (!identity) {
        resolve();
        return;
      }
      resolve(identity.postal.addresses.filter((address) => address.id === addressId)[0]);
    });
  });

module.exports = {
  dao: {
    addPostalAddress,
    updatePostalAddress,
    deletePostalAddress,
    getPostalAddresses,
    getPostalAddressById,
  }
};
