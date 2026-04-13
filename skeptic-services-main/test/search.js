const { expect } = require('chai');
const axios = require('axios');
const { prepare } = require('./prepare');
const helpers = require('./helpers');
const {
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
      signature: '0x942a2bc0c50ca1ccb218154bc3b5468d7de9cb70804efdfe3246418cc249cb985cc0e2da1b4ba09f65117c7028f82c7c2472a21b51c4ffd546dd626a419d57451b',
      cryptoAddress: {
        address: '0x9db9c1d0283b32f98b6bed7f304e46738b102562',
        chain: 'ethereum',
        type: 'account',
      },
      rcToken: '1234567890',
    },
    expected: {
      statusCode: 200,
      bodyRE: /^[a-zA-Z0-9]{32}$/,
    }
  };

let token;
let loginTs;

describe('search identities', () => {

  beforeEach(async () => {
    await prepare();
    expect(await helpers.collectionCount('identities')).to.equal(0);
    // read now timestamp
    {
      const config = {
        method: 'get',
        url: `${baseURL}/misc/now`,
      };
      const resp = await axios.request(config);
      loginTs = parseInt(resp.data);
    }
    // try to authenticate
    {
      const config = {
        method: 'post',
        url: `${baseURL}/auth/wallet`,
        headers: {
          origin: test.input.origin,
        },
        data: {
          message: test.input.message,
          signature: test.input.signature,
          crypto_address: test.input.cryptoAddress,
          network: test.input.network,
          rc_token: test.input.rcToken,
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(test.expected.statusCode);
      if (resp.status === 200) {
        token = resp.data;
      }
      if (test.expected.body) {
        expect(resp.data).to.deep.equal(test.expected.body);
      } else if (test.expected.bodyRE) {
        expect(token).to.match(test.expected.bodyRE);
      }
    }
    expect((await helpers.getOne('identities')).projectSettings.length).to.equal(1);
    // update fields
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
          rc_token: 'test',
          identity: {
            username: 'test-username',
            title: 'test-title',
            first_name: 'test-first-name',
            middle_name: 'test-middle-name',
            last_name: 'test-last-name',
            phone: '0611111111',
            email: 'test@gmail.com',
            email_verified: true, // should ignore this
            mobile: '0622222222',
            mobile_verified: false, // should ignore this
            avatar: 'data:image/png;base64,aaaaa',
            bio: 'test-bio',
            links: [
              {
                title: FORUM,
                link: 'https://forum.com',
              },
              {
                title: PERSONAL_WEBSITE,
                link: 'https://personal.com',
              },
            ],
            social_media_accounts: [
              {
                title: INSTAGRAM,
                link: 'https://instagram.com/xyz',
              },
              {
                title: TWITTER,
                link: 'https://twitter.com/abc',
              },
            ],
            project_settings: {
              include_in_searches: 'true',
              email_marketing_allowed: 'true',
              mobile_marketing_allowed: 'false',
            },
          },
        },
      };
      await axios.request(config);
    }
  });

  it('[search ftml] must fail when no api secret is provided', async () => {
    const headers = {
      origin: test.input.origin,
    };
    const config = {
      method: 'post',
      url: `${baseURL}/identity/search/tfml`,
      headers,
      data: {
        rc_token: 'test',
        queries: [ 'kam' ],
      },
      validateStatus: false
    };
    const resp = await axios.request(config);
    expect(resp.status).to.equal(403);
  });

  it('[search ftml] must return nothing when searching for "kam"', async () => {
    const headers = {
      origin: test.input.origin,
    };
    headers[secretHeaderKey] = apiSecret;
    const config = {
      method: 'post',
      url: `${baseURL}/identity/search/tfml`,
      headers,
      data: {
        rc_token: 'test',
        queries: [ 'kam' ],
      },
      validateStatus: false
    };
    const resp = await axios.request(config);
    expect(resp.status).to.equal(200);
    expect(resp.data.records.length).to.equal(0);
  });

  it('[search ftml] must return the only record when searching for "St-N"', async () => {
    const headers = {
      origin: test.input.origin,
    };
    headers[secretHeaderKey] = apiSecret;
    const config = {
      method: 'post',
      url: `${baseURL}/identity/search/tfml`,
      headers,
      data: {
        rc_token: 'test',
        queries: [ 'St-N' ],
      },
      validateStatus: false
    };
    const resp = await axios.request(config);
    expect(resp.status).to.equal(200);
    expect(resp.data.records.length).to.equal(1);
  });

  it('[search referral] must fail when no api secret is provided', async () => {
    const headers = {
      origin: test.input.origin,
    };
    const config = {
      method: 'post',
      url: `${baseURL}/identity/search/referral`,
      headers,
      data: {
        rc_token: 'test',
        referral_code: 'ABC',
      },
      validateStatus: false
    };
    const resp = await axios.request(config);
    expect(resp.status).to.equal(403);
  });

  it('[search referral] must return 404 when searching for a non-exsiting referral code', async () => {
    const headers = {
      origin: test.input.origin,
    };
    headers[secretHeaderKey] = apiSecret;
    const config = {
      method: 'post',
      url: `${baseURL}/identity/search/referral`,
      headers,
      data: {
        rc_token: 'test',
        referral_code: 'ABC',
      },
      validateStatus: false
    };
    const resp = await axios.request(config);
    expect(resp.status).to.equal(404);
  });

  it('[search referral] must return the only record when searching the existing referral code', async () => {
    // reading the identity to find the referral code
    let referralCode;
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'get',
        url: `${baseURL}/identity/self`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      referralCode = resp.data.project_settings.referral_code;
    }
    // searching for the referral code
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[secretHeaderKey] = apiSecret;
      const config = {
        method: 'post',
        url: `${baseURL}/identity/search/referral`,
        headers,
        data: {
          rc_token: 'test',
          referral_code: referralCode,
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(200);
      expect(resp.data.project_settings.referral_code).to.equal(referralCode);
    }
  });
});

