const logger = require('../../../logger');
const { MongoClient } = require('mongodb');

let client;
let dbName;

const init = async () => {
  const connectionURI = process.env.MONGO_DB_CONNECTION_URI;
  if (!connectionURI) {
    logger.error('MONGO_DB_CONNECTION_URI is not set');
    process.exit(1);
    return;
  }
  dbName = process.env.MONGO_DB_DATABASE_NAME;
  if (!dbName) {
    logger.error('MONGO_DB_DATABASE_NAME is not set');
    process.exit(1);
    return;
  }
  client = new MongoClient(connectionURI);
  await client.connect();
  await client.db(dbName).command({ ping: 1 });
  logger.info('mongo service is initialized');
};

const tx = async (cb) => {
  const getCollection = (collectionName) => {
    return client.db(dbName).collection(collectionName);
  };
  const txOptions = {};
  const session = client.startSession();
  try {
    session.startTransaction(txOptions);
    await cb(client, session, { getCollection });
    await session.commitTransaction();
  } catch (err) {
    logger.error(err);
    await session.abortTransaction();
  } finally {
    await session.endSession();
  }
};

const txCollection = async (collectionName, cb) => {
  await tx(async (client, session, fns) => {
    const collection = fns.getCollection(collectionName);
    await cb(client, session, collection, fns);
  });
};

module.exports = {
  service: {
    init,
    tx,
    txCollection,
  }
};
