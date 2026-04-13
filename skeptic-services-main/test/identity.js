const { expect } = require('chai');
const axios = require('axios');
const { prepare } = require('./prepare');
const helpers = require('./helpers');
const { baseURL, tokenHeaderKey } = require('./config');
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

describe('read and update identities', () => {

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
  });

  it('read empty self identity after login for the first time', async () => {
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
      const identity = resp.data;
      expect(identity.username).to.equal(undefined);
      expect(identity.title).to.equal(undefined);
      expect(identity.first_name).to.equal(undefined);
      expect(identity.middle_name).to.equal(undefined);
      expect(identity.last_name).to.equal(undefined);
      expect(identity.phone).to.equal(undefined);
      expect(identity.email).to.equal(undefined);
      expect(identity.email_verified).to.equal(undefined);
      expect(identity.mobile).to.equal(undefined);
      expect(identity.mobile_verified).to.equal(undefined);
      expect(identity.avatar).to.equal('NO_AVATAR');
      expect(identity.bio).to.equal(undefined);
      expect(identity.links).to.equal(undefined);
      expect(identity.social_media_accounts).to.equal(undefined);
      expect(identity.last_login_ts).to.be.gte(loginTs);
      expect(identity.project_settings.include_in_searches).to.equal('notSet');
      expect(identity.project_settings.has_2fa_enabled).to.equal('notSet');
      expect(identity.project_settings.email_marketing_allowed).to.equal('notSet');
      expect(identity.project_settings.mobile_marketing_allowed).to.equal('notSet');
      expect(identity.project_settings.suspended).to.equal(false);
      expect(identity.project_settings.deactivated).to.equal(false);
      expect(identity.project_settings.can_grant_role).to.equal(false);
      expect(identity.project_settings.referral_code.length).to.equal(9);
      expect(identity.project_settings.roles.length).to.equal(1);
      expect(identity.project_settings.roles[0]).to.equal(USER_ROLE);
    }
  });

  it('update must fail when there is no identity provided', async () => {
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
      },
      validateStatus: false
    };
    const resp = await axios.request(config);
    expect(resp.status).to.equal(400);
    expect(resp.data).to.equal('no identity is found');
  });

  [
    { username: '', status: 200, response: 'ok' },
    { username: '.abc', status: 400, response: 'username is not valid' },
    { username: '_abc', status: 400, response: 'username is not valid' },
    { username: '-abc', status: 400, response: 'username is not valid' },
    { username: 'abc..rt', status: 400, response: 'username is not valid' },
    { username: 'abc_-rt', status: 400, response: 'username is not valid' },
    { username: 'abc.-rt', status: 400, response: 'username is not valid' },
    { username: 'abc--rt', status: 400, response: 'username is not valid' },
    { username: 'abc__rt', status: 400, response: 'username is not valid' },
    { username: 'abcrt_', status: 400, response: 'username is not valid' },
    { username: 'abcrt.', status: 400, response: 'username is not valid' },
    { username: 'abcrt-', status: 400, response: 'username is not valid' },
    { username: 'abcrt@gmail.com', status: 400, response: 'username is not valid' },
    { username: 'abcdefghijklmnopqrstuvwxyz', status: 400, response: 'username is not valid' },
    { username: 'abcdefg-12a', status: 200, response: 'ok' },
    { username: 'abc.defg', status: 200, response: 'ok' },
    { username: 'abc.de.fg', status: 200, response: 'ok' },
    { username: 'abc.de_fg', status: 200, response: 'ok' },
    { username: 'a-bc.de_fg', status: 200, response: 'ok' },
  ].forEach((t) =>
    it(`update username with value [${t.username}]`, async () => {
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
            username: t.username,
          },
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(t.status);
      expect(resp.data).to.equal(t.response);
    })
  );

  [
    { email: '', status: 200, response: 'ok' },
    { email: 'adasad', status: 400, response: 'email is not valid' },
    { email: 'sdf@qwe', status: 400, response: 'email is not valid' },
    { email: '@gmail.com', status: 400, response: 'email is not valid' },
    { email: `${'abcdefghijklmnopqrstuvwxyz'.repeat(3)}@gmail.com`,
      status: 400, response: 'length has exceeded the max' },
  ].forEach((t) =>
    it(`update email with value [${t.email}]`, async () => {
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
            email: t.email,
          },
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(t.status);
      expect(resp.data).to.equal(t.response);
    })
  );

  [
    'phone',
    'mobile',
  ].forEach((field) =>
    [
      { value: '', status: 200, response: 'ok' },
      { value: 'abc def', status: 400, response: `${field} is not valid` },
      { value: 'abcdef', status: 400, response: `${field} is not valid` },
      { value: '061102ab34', status: 400, response: `${field} is not valid` },
      { value: 'as0611060215', status: 400, response: `${field} is not valid` },
      { value: '+++310611060215', status: 400, response: `${field} is not valid` },
      { value: '+31i-06110-60215', status: 400, response: `${field} is not valid` },
      { value: '+31611', status: 400, response: `${field} is not valid` },
      { value: '++310611060215', status: 200, response: 'ok' },
      { value: '-310611060215', status: 200, response: 'ok' },
      { value: '+31611060215', status: 200, response: 'ok' },
      { value: '+31-0611060215', status: 200, response: 'ok' },
      { value: '0031611060215', status: 200, response: 'ok' },
      { value: '0611060215', status: 200, response: 'ok' },
      { value: '+31611060215161718192021', status: 200, response: 'ok' },
      { value: `+31${'611060215161718192021'.repeat(3)}`, status: 400, response: 'length has exceeded the max' },
    ].forEach((t) =>
      it(`update ${field} with value [${t.value}]`, async () => {
        const headers = {
          origin: test.input.origin,
        };
        headers[tokenHeaderKey] = token;
        const identity = {};
        identity[field] = t.value;
        const config = {
          method: 'post',
          url: `${baseURL}/identity/self`,
          headers,
          data: {
            rc_token: 'test',
            identity,
          },
          validateStatus: false
        };
        const resp = await axios.request(config);
        expect(resp.status).to.equal(t.status);
        expect(resp.data).to.equal(t.response);
      })
    )
  );

  [
    { avatar: 'NO_AVATAR', status: 200, response: 'ok' },
    { avatar: '', status: 200, response: 'ok' },
    { avatar: 'adasad', status: 400, response: 'avatar is not valid' },
    { avatar: 'data:', status: 400, response: 'avatar is not valid' },
    { avatar: 'data:image/png', status: 400, response: 'avatar is not valid' },
    { avatar: 'data:image/png;base64,', status: 400, response: 'avatar is not valid' },
    { avatar: 'data:image/png;text,kakjahsdk', status: 400, response: 'avatar is not valid' },
    { avatar: 'data:image/svg;text,kakjahsdk', status: 400, response: 'avatar is not valid' },
    { avatar: `data:image/png;base64,${'a'.repeat(500)}`, status: 200, response: 'ok' },
    { avatar: `data:image/jpeg;base64,${'a'.repeat(500)}`, status: 200, response: 'ok' },
    { avatar: `data:image/jpg;base64,${'a'.repeat(500)}`, status: 200, response: 'ok' },
    { avatar: `data:image/gif;base64,${'a'.repeat(500)}`, status: 200, response: 'ok' },
    { avatar: `data:image/png;base64,${'a'.repeat(190 * 1024)}`, status: 200, response: 'ok' },
    { avatar: `data:image/png;base64,${'a'.repeat(270 * 1024)}`, status: 400, response: 'avatar is not valid' },
  ].forEach((t) =>
    it(`update avatar with value [${t.avatar.length > 30 ?
      `length of ${t.avatar.length}` : t.avatar}]`, async () => {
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
            avatar: t.avatar,
          },
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(t.status);
      expect(resp.data).to.equal(t.response);
    })
  );

  [
    'title',
    'first_name',
    'middle_name',
    'last_name',
  ].forEach((field) =>
    [
      { value: '', status: 200, response: 'ok' },
      { value: 'abc def', status: 200, response: 'ok' },
      { value: 'abcdefghijklmnopqrstuvwxyz'.repeat(2), status: 200, response: 'ok' },
      { value: 'abcdefghijklmnopqrstuvwxyz'.repeat(3), status: 400, response: 'length has exceeded the max' },
    ].forEach((t) =>
      it(`update ${field} with a string value with length [${t.value.length}]`, async () => {
        const headers = {
          origin: test.input.origin,
        };
        headers[tokenHeaderKey] = token;
        const identity = {};
        identity[field] = t.value;
        const config = {
          method: 'post',
          url: `${baseURL}/identity/self`,
          headers,
          data: {
            rc_token: 'test',
            identity,
          },
          validateStatus: false
        };
        const resp = await axios.request(config);
        expect(resp.status).to.equal(t.status);
        expect(resp.data).to.equal(t.response);
      })
    )
  );

  it('update self identity after login', async () => {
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
      const identity = resp.data;
      referralCode = identity.project_settings.referral_code;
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
      const identity = resp.data;
      expect(identity.username).to.equal('test-username');
      expect(identity.title).to.equal('test-title');
      expect(identity.first_name).to.equal('test-first-name');
      expect(identity.middle_name).to.equal('test-middle-name');
      expect(identity.last_name).to.equal('test-last-name');
      expect(identity.phone).to.equal('0611111111');
      expect(identity.email).to.equal('test@gmail.com');
      expect(identity.email_verified).to.equal(false);
      expect(identity.mobile).to.equal('0622222222');
      expect(identity.mobile_verified).to.equal(false);
      expect(identity.avatar).to.equal('data:image/png;base64,aaaaa');
      expect(identity.bio).to.equal('test-bio');
      expect(identity.links).to.deep.equal([
        {
          title: FORUM,
          link: 'https://forum.com',
        },
        {
          title: PERSONAL_WEBSITE,
          link: 'https://personal.com',
        },
      ]);
      expect(identity.social_media_accounts).to.deep.equal([
        {
          title: INSTAGRAM,
          link: 'https://instagram.com/xyz',
        },
        {
          title: TWITTER,
          link: 'https://twitter.com/abc',
        },
      ]);
      expect(identity.last_login_ts).to.be.gte(loginTs);
      expect(identity.project_settings.include_in_searches).to.equal('true');
      expect(identity.project_settings.has_2fa_enabled).to.equal('notSet');
      expect(identity.project_settings.email_marketing_allowed).to.equal('true');
      expect(identity.project_settings.mobile_marketing_allowed).to.equal('false');
      expect(identity.project_settings.suspended).to.equal(false);
      expect(identity.project_settings.deactivated).to.equal(false);
      expect(identity.project_settings.can_grant_role).to.equal(false);
      expect(identity.project_settings.referral_code).to.equal(referralCode);
      expect(identity.project_settings.referral_code.length).to.equal(9);
      expect(identity.project_settings.roles.length).to.equal(1);
      expect(identity.project_settings.roles[0]).to.equal(USER_ROLE);
    }
    expect(await helpers.collectionCount('identities')).to.equal(1);
    expect((await helpers.getOne('identities')).projectSettings.length).to.equal(1);
  });

  it('delete identity fields', async () => {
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
          },
        },
      };
      await axios.request(config);
    }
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
      const identity = resp.data;
      expect(identity.username).to.equal('test-username');
      expect(identity.title).to.equal('test-title');
      expect(identity.first_name).to.equal('test-first-name');
      expect(identity.middle_name).to.equal('test-middle-name');
      expect(identity.last_name).to.equal('test-last-name');
      expect(identity.phone).to.equal('0611111111');
      expect(identity.email).to.equal('test@gmail.com');
      expect(identity.email_verified).to.equal(false);
      expect(identity.mobile).to.equal('0622222222');
      expect(identity.mobile_verified).to.equal(false);
      expect(identity.avatar).to.equal('data:image/png;base64,aaaaa');
      expect(identity.bio).to.equal('test-bio');
    }
    expect(await helpers.collectionCount('identities')).to.equal(1);
    expect((await helpers.getOne('identities')).projectSettings.length).to.equal(1);
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'delete',
        url: `${baseURL}/identity/self`,
        headers,
        data: {
          rc_token: 'test',
          fields: [
            'username', // mut be ignored
            'title',
            'middle_name',
            'email',  // must be ignored
            'avatar', // must be ignored
            'phone',
            'mobile_verified', // must be ignored
            'mobile',
          ],
        },
      };
      await axios.request(config);
    }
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
      const identity = resp.data;
      expect(identity.username).to.equal('test-username');
      expect(identity.title).to.equal(undefined);
      expect(identity.first_name).to.equal('test-first-name');
      expect(identity.middle_name).to.equal(undefined);
      expect(identity.last_name).to.equal('test-last-name');
      expect(identity.phone).to.equal(undefined);
      expect(identity.email).to.equal('test@gmail.com');
      expect(identity.email_verified).to.equal(false);
      expect(identity.mobile).to.equal(undefined);
      expect(identity.mobile_verified).to.equal(undefined);
      expect(identity.avatar).to.equal('data:image/png;base64,aaaaa');
      expect(identity.bio).to.equal('test-bio');
    }
    expect(await helpers.collectionCount('identities')).to.equal(1);
    expect((await helpers.getOne('identities')).projectSettings.length).to.equal(1);
  });
});
