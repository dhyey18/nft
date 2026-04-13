const { expect } = require('chai');
const axios = require('axios');
const helpers = require('./helpers');
const { prepare } = require('./prepare');
const { baseURL, tokenHeaderKey } = require('./config');
const { it, describe, beforeEach } = require('mocha');

// TODO(kam): test crypto_address.type to be only 'contract' or 'account'
// TODO(kam): test crypto_address.chain to be only 'ethereum' or 'polygon'
// TODO(kam): test network to be 'ethereum' or 'polygon'

const tests = [
  {
    title: 'must fail when "message" field is missing',
    input: {
      origin: 'https://app1.testProject1.com', // existing app
      network: 'rinkeby',
      signature: '0xabcabcabc',
      cryptoAddress: {
        address: '0xabcabcabc',
        chain: 'ethereum',
        type: 'account',
      },
      rcToken: '1234567890',
    },
    expected: {
      statusCode: 400,
      body: [ 'field "message" is mandatory' ],
    }
  },
  {
    title: 'must fail when "signature" field is missing',
    input: {
      origin: 'https://app1.testProject1.com', // existing app
      network: 'rinkeby',
      message: '0xabcabcabc',
      cryptoAddress: {
        address: '0xabcabcabc',
        chain: 'ethereum',
        type: 'account',
      },
      rcToken: '1234567890',
    },
    expected: {
      statusCode: 400,
      body: [ 'field "signature" is mandatory' ],
    }
  },
  {
    title: 'must fail when "crypto_address" field is missing',
    input: {
      origin: 'https://app1.testProject1.com', // existing app
      network: 'rinkeby',
      message: '0xabcabcabc',
      signature: '0xabcabcabc',
      rcToken: '1234567890',
    },
    expected: {
      statusCode: 400,
      body: [ 'field "crypto_address" is mandatory' ],
    }
  },
  {
    title: 'must fail when "rc_token" field is missing',
    input: {
      origin: 'https://app1.testProject1.com', // existing app
      network: 'rinkeby',
      message: '0xabcabcabc',
      signature: '0xabcabcabc',
      cryptoAddress: {
        address: '0xabcabcabc',
        chain: 'ethereum',
        type: 'account',
      },
    },
    expected: {
      statusCode: 400,
      body: [ 'field "rc_token" is mandatory' ],
    }
  },
  {
    title: 'must fail when "network" field is missing',
    input: {
      origin: 'https://app1.testProject1.com', // existing app
      message: '0xabcabcabc',
      signature: '0xabcabcabc',
      cryptoAddress: {
        address: '0xabcabcabc',
        chain: 'ethereum',
        type: 'account',
      },
      rcToken: '1234567890',
    },
    expected: {
      statusCode: 400,
      body: [ 'field "network" is mandatory' ],
    }
  },
  {
    title: 'must fail when some fields are  missing',
    input: {
      origin: 'https://app1.testProject1.com', // existing app
      message: '0xabcabcabc',
      cryptoAddress: {
        address: '0xabcabcabc',
        chain: 'ethereum',
        type: 'account',
      },
    },
    expected: {
      statusCode: 400,
      body: [
        'field "signature" is mandatory',
        'field "network" is mandatory',
        'field "rc_token" is mandatory',
      ],
    }
  },
  {
    title: 'must fail when "crypto_address.address" is missing',
    input: {
      origin: 'https://app1.testProject1.com', // existing app
      network: 'rinkeby',
      message: '0xabcabcabc',
      signature: '0xabcabcabc',
      cryptoAddress: {
        chain: 'ethereum',
        type: 'contract',
      },
      rcToken: '1234567890',
    },
    expected: {
      statusCode: 400,
      body: 'crypto address is not valid',
    }
  },
  {
    title: 'must fail when "crypto_address.chain" is missing',
    input: {
      origin: 'https://app1.testProject1.com', // existing app
      network: 'rinkeby',
      message: '0xabcabcabc',
      signature: '0xabcabcabc',
      cryptoAddress: {
        address: '0xabcabcabc',
        type: 'contract',
      },
      rcToken: '1234567890',
    },
    expected: {
      statusCode: 400,
      body: 'crypto address is not valid',
    }
  },
  {
    title: 'must fail when "crypto_address.type" is missing',
    input: {
      origin: 'https://app1.testProject1.com', // existing app
      network: 'rinkeby',
      message: '0xabcabcabc',
      signature: '0xabcabcabc',
      cryptoAddress: {
        address: '0xabcabcabc',
        chain: 'ethereum',
      },
      rcToken: '1234567890',
    },
    expected: {
      statusCode: 400,
      body: 'crypto address is not valid',
    }
  },
  {
    title: 'must fail when crypto address type is not "account"',
    input: {
      origin: 'https://app1.testProject1.com', // existing app
      network: 'rinkeby',
      message: '0xabcabcabc',
      signature: '0xabcabcabc',
      cryptoAddress: {
        address: '0xabcabcabc',
        chain: 'ethereum',
        type: 'contract',
      },
      rcToken: '1234567890',
    },
    expected: {
      statusCode: 400,
      body: 'type of crypto address is not "account"',
    }
  },
  {
    title: 'must fail when trying to authenticate a wallet from an origin that does not have any app mapping',
    input: {
      origin: 'https://app3.testProject1.com',
      network: 'rinkeby',
      message: '0xabcabcabc',
      signature: '0xabcabcabc',
      cryptoAddress: {
        address: '0xabcabcabc',
        chain: 'ethereum',
        type: 'account',
      },
      rcToken: '1234567890',
    },
    expected: {
      statusCode: 400,
      body: 'could not detect the app',
    }
  },
  {
    // only: true,
    title: 'successful wallet authentication',
    input: {
      origin: 'https://app1.testProject1.com',
      network: 'rinkeby',
      message: '0x0a57656c636f6d6520746f20546865204b697373204e46542041727444726f702070726573656e7465642062792042656c766564657265202b206172746551210a0a596f75206e65656420746f207369676e2074686973206d65737361676520696e206f7264657220746f207573652042656c766564657265202b2061727465512073657276696365732e204279207369676e696e672074686973206d6573736167652c20796f75206167726565207769746820746865207072697661637920706f6c69637920616e6420746865207465726d73206f6620736572766963652e20546865792063616e20626520666f756e642061740a68747470733a2f2f7468656b6973732e6172742f732f544f532e68746d6c2e0a0a456e6a6f7920746865204e465420776f726c6421',
      signature: '0x942a2bc0c50ca1ccb218154bc3b5468d7de9cb70804efdfe3246418cc249cb985cc0e2da1b4ba09f65117c7028f82c7c2472a21b51c4ffd546dd626a419d57451b',
      cryptoAddress: {
        address: '0x9db9c1d0283b32f98b6bed7f304e46738b102562',
        chain: 'EthEReum',
        type: 'account',
      },
      rcToken: '1234567890',
    },
    expected: {
      statusCode: 200,
      bodyRE: /^[a-zA-Z0-9]{32}$/,
    }
  }
];

describe('authenticate wallet', () => {

  beforeEach(async () => {
    await prepare();
  });

  tests.forEach((test) => {
    const fn = async () => {
      let token;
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
      if (!token) {
        return;
      }
      // reading the session info without providing the token must fail
      {
        const config = {
          method: 'get',
          url: `${baseURL}/auth`,
          headers: {
            origin: test.input.origin,
          },
          validateStatus: false
        };
        const resp = await axios.request(config);
        expect(resp.status).to.equal(401);
      }
      // reading the session info
      {
        const headers = {
          origin: test.input.origin,
        };
        headers[tokenHeaderKey] = token;
        const config = {
          method: 'get',
          url: `${baseURL}/auth`,
          headers,
          validateStatus: false
        };
        const resp = await axios.request(config);
        // console.log(JSON.stringify(resp.data, null, 2));
        expect(resp.status).to.equal(200);
        expect(resp.data.token).to.equal(token);
        expect(resp.data.app.name).to.equal('testProject1.app1');
        expect(resp.data.app.project_apps[0].name).to.equal('testProject1.app2');
      }
      // verify the token
      {
        const headers = {
          origin: test.input.origin,
        };
        headers[tokenHeaderKey] = token;
        const config = {
          method: 'get',
          url: `${baseURL}/auth/verify`,
          headers,
          validateStatus: false
        };
        const resp = await axios.request(config);
        // console.log(JSON.stringify(resp.data, null, 2));
        expect(resp.status).to.equal(200);
        expect(resp.data.address).to.equal('0x9db9c1d0283b32f98b6bed7f304e46738b102562');
        expect(resp.data.chain).to.equal('ethereum');
        expect(resp.data.type).to.equal('account');
      }
      // logout should succeed when not sending the token
      {
        const config = {
          method: 'delete',
          url: `${baseURL}/auth`,
          headers: {
            origin: test.input.origin,
          },
          validateStatus: false
        };
        const resp = await axios.request(config);
        expect(resp.status).to.equal(200);
      }
      // logout should succeed when sending the token
      {
        const headers = {
          origin: test.input.origin,
        };
        headers[tokenHeaderKey] = token;
        const config = {
          method: 'delete',
          url: `${baseURL}/auth`,
          headers,
          validateStatus: false
        };
        const resp = await axios.request(config);
        expect(resp.status).to.equal(200);
      }
      // reading the session info must fail now
      {
        const headers = {
          origin: test.input.origin,
        };
        headers[tokenHeaderKey] = token;
        const config = {
          method: 'get',
          url: `${baseURL}/auth`,
          headers,
          validateStatus: false
        };
        const resp = await axios.request(config);
        expect(resp.status).to.equal(401);
      }
    };
    if (test.only) {
      it.only(test.title, fn);
    } else {
      it(test.title, fn);
    }
  });

  it('multiple back-to-back authentications without logout must not result in more than one project settings record', async () => {
    const test = tests[tests.length - 1];
    for (let i = 1; i <= 5; i++) {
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
      expect(resp.status).to.equal(200);
      const token = resp.data;
      expect(token).to.match(test.expected.bodyRE);
      expect((await helpers.getOne('identities')).projectSettings.length).to.equal(1);
    }
  });
});
