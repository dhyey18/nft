const { MongoClient } = require('mongodb');
const { dbName } = require('./config');
const { tx } = require('./helpers');

const getClient = async () => {
  const connectionURI = 'mongodb://root:root12345@localhost:27017/?maxPoolSize=20&w=majority';
  const client = new MongoClient(connectionURI);
  await client.connect();
  await client.db(dbName).command({ ping: 1 });
  return client;
};

const prepare = async () => {
  const client = await getClient();
  await tx(client, async (client) => {
    const projects = client.db(dbName).collection('projects');
    const apps = client.db(dbName).collection('apps');
    const identities = client.db(dbName).collection('identities');
    {
      await identities.deleteMany({});
      await apps.deleteMany({});
      await projects.deleteMany({});
    }
    {
      const projectId = (await projects.insertMany([
        {
          name: 'testProject1',
          description: '',
          excludedCountries: [
            'RU',
          ],
        }
      ])).insertedIds[0];
      (await apps.insertMany([
        {
          name: 'testProject1.app1',
          description: '',
          _projectId: projectId,
          origins: [
            'https://app1.testProject1.com',
            'https://app1-testProject1.com',
          ],
          excludedCountries: [
            'BY',
          ],
        },
        {
          name: 'testProject1.app2',
          description: '',
          _projectId: projectId,
          origins: [
            'https://app2.testProject1.com',
            'http://localhost:3000',
            'https://localhost:3000',
          ],
          excludedCountries: [
            'IR',
            'SY',
          ],
        },
      ])).insertedIds;
    }
  });
  await client.close();
};

module.exports = {
  getClient,
  prepare,
};
