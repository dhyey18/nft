const { MongoClient } = require('mongodb');
const { dbName } = require('./config');

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const tx = async (client, cb) => {
  const txOptions = {
    readPreference: 'primary',
    readConcern: { level: 'local' },
    writeConcern: { w: 'majority' }
  };
  const session = client.startSession();
  session.startTransaction(txOptions);
  try {
    await cb(client, session);
    await session.commitTransaction();
  } catch (err) {
    console.error(err);
    await session.abortTransaction();
  } finally {
    await session.endSession();
  }
};

const collectionCount = (colName) => new Promise(async (resolve) => {
  const connectionURI = 'mongodb://root:root12345@localhost:27017/?maxPoolSize=20&w=majority';
  const client = new MongoClient(connectionURI);
  await client.connect();
  await client.db(dbName).command({ ping: 1 });
  await tx(client, async () => {
    const col = client.db(dbName).collection(colName);
    resolve(await col.count());
  });
  client.close();
});

const getOne = (colName) => new Promise(async (resolve) => {
  const connectionURI = 'mongodb://root:root12345@localhost:27017/?maxPoolSize=20&w=majority';
  const client = new MongoClient(connectionURI);
  await client.connect();
  await client.db(dbName).command({ ping: 1 });
  await tx(client, async () => {
    const col = client.db(dbName).collection(colName);
    const obj = await col.findOne();
    resolve(obj);
  });
  client.close();
});

module.exports = {
  delay,
  tx,
  collectionCount,
  getOne,
};
