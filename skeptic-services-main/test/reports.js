const { expect } = require('chai');
const axios = require('axios');
const { getClient, prepare } = require('./prepare');
const { tx } = require('./helpers');
const {
  dbName,
  baseURL,
  tokenHeaderKey,
  secretHeaderKey,
  apiSecret,
} = require('./config');
const { it, describe, beforeEach } = require('mocha');

const { USER_ROLE } = require('../src/modules/common/constants/roles');
const { PERSONAL_WEBSITE, FORUM } = require('../src/modules/common/constants/links');
const { INSTAGRAM, TWITTER } = require('../src/modules/common/constants/social');

const test =
  {
    input: {
      origin: 'https://app1.testProject1.com',
      network: 'rinkeby',
      message: '0x0a57656c636f6d6520746f20546865204b697373204e46542041727444726f702070726573656e7465642062792042656c766564657265202b206172746551210a0a596f75206e65656420746f207369676e2074686973206d65737361676520696e206f7264657220746f207573652042656c766564657265202b2061727465512073657276696365732e204279207369676e696e672074686973206d6573736167652c20796f75206167726565207769746820746865207072697661637920706f6c69637920616e6420746865207465726d73206f6620736572766963652e20546865792063616e20626520666f756e642061740a68747470733a2f2f7468656b6973732e6172742f732f544f532e68746d6c2e0a0a456e6a6f7920746865204e465420776f726c6421',
      ids: [
        {
          signature: '0x942a2bc0c50ca1ccb218154bc3b5468d7de9cb70804efdfe3246418cc249cb985cc0e2da1b4ba09f65117c7028f82c7c2472a21b51c4ffd546dd626a419d57451b',
          cryptoAddress: {
            address: '0x9db9c1d0283b32f98b6bed7f304e46738b102562',
            chain: 'ethereum',
            type: 'account',
          },
          identity: {
            email: 'bbb@gmail.com',
            email_verified: false,
            project_settings: {
              email_marketing_allowed: 'true',
            },
          },
        },
        {
          signature: '0x247bad5e40d5094eab72bc24f018fb429bc24f215f345b4d7eb776de050bd2910262ecd1e066b8018477b80d5607c04cddc84e526ba34832cd8e80163000c06b1c',
          cryptoAddress: {
            address: '0xC5Eb7bD985D9617C9dFAB5d72cecFbf7E20477cE',
            chain: 'ethereum',
            type: 'account',
          },
          identity: {
            email: 'ccc@gmail.com',
            email_verified: true,
            project_settings: {
              email_marketing_allowed: 'true',
            },
          },
        },
        {
          signature: '0xfc1ecf2e13768bd7dd2d9fd41922f980655b28f4e59bde2360436c1ec5d2041d4c76867a51121423d7fa1663d14c9849248b1a84ffa87f500001cae427fa9c201c',
          cryptoAddress: {
            address: '0x05bE8A6AF4037A60cf37E3Acb2d1633335767935',
            chain: 'ethereum',
            type: 'account',
          },
          identity: {
            email: 'aaa@gmail.com',
            email_verified: true,
            project_settings: {
              email_marketing_allowed: 'true',
            },
          },
        },
        {
          signature: '0x3070c77e31e19d9ba99fa18252f1c3a9abd40852671fd32ce7cc049bc39d39042cbe9fede19645066f1b39a9e02e725330bd3b9d34f1bf4b0e43ce05904701971b',
          cryptoAddress: {
            address: '0xB9FC8D02b3F3cE3a067B3A354C1Ccb7762C14665',
            chain: 'ethereum',
            type: 'account',
          },
          identity: {
            email: 'ddd@gmail.com',
            email_verified: true,
            project_settings: {
              email_marketing_allowed: 'notSet',
            },
          },
        },
        {
          signature: '0x8ffe5edaac19f6a5fabd2a1600b6edcda82cea75458b2d3cb7766e5e2641643d5a9fa6b825881c7d5b22e4dd7accab320eb124b4f8fd5de983bf5a437e1b7a1d1c',
          cryptoAddress: {
            address: '0xD650d1Ba25921d6FA55C9dd67cF67E88Caf25704',
            chain: 'ethereum',
            type: 'account',
          },
          identity: {
            email: 'eee@gmail.com',
            email_verified: true,
            project_settings: {
              email_marketing_allowed: 'false',
            },
          },
        }
      ],
      rcToken: '1234567890',
    },
    expected: {
      statusCode: 200,
      bodyRE: /^[a-zA-Z0-9]{32}$/,
    }
  };

let token;
let loginTs;

describe('reports', () => {

  beforeEach(async () => {
    await prepare();
    {
      const config = {
        method: 'get',
        url: `${baseURL}/misc/now`,
      };
      const resp = await axios.request(config);
      loginTs = parseInt(resp.data);
    }
    const client = await getClient();
    for (let idCounter = 0; idCounter < test.input.ids.length; idCounter++) {
      const id = test.input.ids[idCounter];
      let token;
      {
        const config = {
          method: 'post',
          url: `${baseURL}/auth/wallet`,
          headers: {
            origin: test.input.origin,
          },
          data: {
            message: test.input.message,
            signature: id.signature,
            crypto_address: id.cryptoAddress,
            network: test.input.network,
            rc_token: test.input.rcToken,
          },
          validateStatus: false
        };
        const resp = await axios.request(config);
        expect(resp.status).to.equal(200);
        token = resp.data;
        expect(token).to.match(test.expected.bodyRE);
      }
      {
        const headers = {
          origin: test.input.origin,
        };
        headers[tokenHeaderKey] = token;
        const config = {
          method: 'post',
          url: `${baseURL}/identity/self`,
          headers,
          data: {
            rc_token: test.input.rcToken,
            identity: id.identity,
          },
          validateStatus: false
        };
        const resp = await axios.request(config);
        expect(resp.status).to.equal(200);
        expect(resp.data).to.equal('ok');

        // the self identity update endpoint does not accept email_verified, therefore
        // we need to do it manually.

        await tx(client, async (client) => {
          const identities = client.db(dbName).collection('identities');
          await identities.updateOne(
            {
              email: id.identity.email,
            },
            {
              $set: {
                emailVerified: id.identity.email_verified,
              }
            }
          );
        });
      }
    }
    await client.close();
  });

  it.only('read all emails', async () => {
    const headers = {
      origin: test.input.origin,
    };
    headers[secretHeaderKey] = apiSecret;
    const config = {
      method: 'get',
      headers,
      url: `${baseURL}/reports/emails/all`,
    };
    const resp = await axios.request(config);
    expect(resp.data).to.deep.equal([
      {
        email: 'aaa@gmail.com',
        marketing_allowed: true,
        email_verified: true,
        crypto_addresses: [
          {
            address: '0x05be8a6af4037a60cf37e3acb2d1633335767935'.toLowerCase(),
            chain: 'ethereum',
            type: 'account',
          },
          {
            address: '0x05be8a6af4037a60cf37e3acb2d1633335767935'.toLowerCase(),
            chain: 'polygon',
            type: 'account',
          },
        ],
      },
      {
        email: 'bbb@gmail.com',
        marketing_allowed: true,
        email_verified: false,
        crypto_addresses: [
          {
            address: '0x9db9c1d0283b32f98b6bed7f304e46738b102562'.toLowerCase(),
            chain: 'ethereum',
            type: 'account',
          },
          {
            address: '0x9db9c1d0283b32f98b6bed7f304e46738b102562'.toLowerCase(),
            chain: 'polygon',
            type: 'account',
          },
        ],
      },
      {
        email: 'ccc@gmail.com',
        marketing_allowed: true,
        email_verified: true,
        crypto_addresses: [
          {
            address: '0xc5eb7bd985d9617c9dfab5d72cecfbf7e20477ce'.toLowerCase(),
            chain: 'ethereum',
            type: 'account',
          },
          {
            address: '0xc5eb7bd985d9617c9dfab5d72cecfbf7e20477ce'.toLowerCase(),
            chain: 'polygon',
            type: 'account',
          },
        ],
      },
      {
        email: 'ddd@gmail.com',
        marketing_allowed: false,
        email_verified: true,
        crypto_addresses: [
          {
            address: '0xB9FC8D02b3F3cE3a067B3A354C1Ccb7762C14665'.toLowerCase(),
            chain: 'ethereum',
            type: 'account',
          },
          {
            address: '0xB9FC8D02b3F3cE3a067B3A354C1Ccb7762C14665'.toLowerCase(),
            chain: 'polygon',
            type: 'account',
          },
        ],
      },
      {
        email: 'eee@gmail.com',
        marketing_allowed: false,
        email_verified: true,
        crypto_addresses: [
          {
            address: '0xD650d1Ba25921d6FA55C9dd67cF67E88Caf25704'.toLowerCase(),
            chain: 'ethereum',
            type: 'account',
          },
          {
            address: '0xD650d1Ba25921d6FA55C9dd67cF67E88Caf25704'.toLowerCase(),
            chain: 'polygon',
            type: 'account',
          },
        ],
      },
    ]);
  });

  it('read marketing emails', async () => {
    const headers = {
      origin: test.input.origin,
    };
    headers[secretHeaderKey] = apiSecret;
    const config = {
      method: 'get',
      headers,
      url: `${baseURL}/reports/emails/marketing`,
    };
    const resp = await axios.request(config);
    expect(resp.data).to.deep.equal([
      {
        email: 'aaa@gmail.com',
        crypto_addresses: [
          {
            address: '0x05be8a6af4037a60cf37e3acb2d1633335767935'.toLowerCase(),
            chain: 'ethereum',
            type: 'account',
          },
          {
            address: '0x05be8a6af4037a60cf37e3acb2d1633335767935'.toLowerCase(),
            chain: 'polygon',
            type: 'account',
          },
        ],
      },
      {
        email: 'ccc@gmail.com',
        crypto_addresses: [
          {
            address: '0xc5eb7bd985d9617c9dfab5d72cecfbf7e20477ce'.toLowerCase(),
            chain: 'ethereum',
            type: 'account',
          },
          {
            address: '0xc5eb7bd985d9617c9dfab5d72cecfbf7e20477ce'.toLowerCase(),
            chain: 'polygon',
            type: 'account',
          },
        ],
      },
    ]);
  });
});
