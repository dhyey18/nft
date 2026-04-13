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

describe('postal service', () => {

  let token;
  let loginTs;

  beforeEach(async () => {
    await prepare();
    // read now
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
  });

  it('read countries', async () => {
    {
      const headers = {
        origin: 'https://app1.testProject1.com',
      };
      const config = {
        method: 'get',
        url: `${baseURL}/postal/countries`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      const countries = resp.data;
      expect(countries.length).to.equal(248);
    }
    {
      const headers = {
        origin: 'https://app2.testProject1.com',
      };
      const config = {
        method: 'get',
        url: `${baseURL}/postal/countries`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      const countries = resp.data;
      expect(countries.length).to.equal(247);
    }
  });

  it('reading states must fail when no country code is provided', async () => {
    const headers = {
      origin: test.input.origin,
    };
    const config = {
      method: 'get',
      url: `${baseURL}/postal/states/`,
      headers,
      validateStatus: false
    };
    const resp = await axios.request(config);
    // console.log(JSON.stringify(resp.data, null, 2));
    expect(resp.status).to.equal(404);
  });

  [ 'A', 'A_', 'A-', '2R', '-R' ].forEach((badCountryCode) =>
    it(`reading states must fail when providing a bad country code: ${badCountryCode}`, async () => {
      const headers = {
        origin: test.input.origin,
      };
      const config = {
        method: 'get',
        url: `${baseURL}/postal/states/${badCountryCode}`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(400);
    })
  );

  it('read states of an excluded country must fail', async () => {
    const headers = {
      origin: test.input.origin,
    };
    const config = {
      method: 'get',
      url: `${baseURL}/postal/states/ru`,
      headers,
      validateStatus: false
    };
    const resp = await axios.request(config);
    // console.log(JSON.stringify(resp.data, null, 2));
    expect(resp.status).to.equal(400);
  });

  it('read states of a non-existing country', async () => {
    const headers = {
      origin: test.input.origin,
    };
    const config = {
      method: 'get',
      url: `${baseURL}/postal/states/xy`,
      headers,
      validateStatus: false
    };
    const resp = await axios.request(config);
    // console.log(JSON.stringify(resp.data, null, 2));
    expect(resp.status).to.equal(404);
  });

  it('read states', async () => {
    const headers = {
      origin: test.input.origin,
    };
    const config = {
      method: 'get',
      url: `${baseURL}/postal/states/uS`,
      headers,
      validateStatus: false
    };
    const resp = await axios.request(config);
    // console.log(JSON.stringify(resp.data, null, 2));
    expect(resp.status).to.equal(200);
    const states = resp.data;
    expect(states.length).to.equal(66);
  });

  it('reading cities must fail when no country or state code is provided', async () => {
    {
      const headers = {
        origin: test.input.origin,
      };
      const config = {
        method: 'get',
        url: `${baseURL}/postal/cities/`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(404);
    }
    {
      const headers = {
        origin: test.input.origin,
      };
      const config = {
        method: 'get',
        url: `${baseURL}/postal/cities/US`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(404);
    }
  });

  [ 'A', 'A_', 'A-', '2R', '-R' ].forEach((badCountryCode) =>
    it(`reading cities must fail when providing a bad country code: ${badCountryCode}`, async () => {
      const headers = {
        origin: test.input.origin,
      };
      const config = {
        method: 'get',
        url: `${baseURL}/postal/cities/${badCountryCode}/NY`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(400);
    })
  );

  it('read cities of an excluded country must fail', async () => {
    const headers = {
      origin: test.input.origin,
    };
    const config = {
      method: 'get',
      url: `${baseURL}/postal/cities/ru/somewhere`,
      headers,
      validateStatus: false
    };
    const resp = await axios.request(config);
    // console.log(JSON.stringify(resp.data, null, 2));
    expect(resp.status).to.equal(400);
  });

  it('read cities of a non-existing country', async () => {
    const headers = {
      origin: test.input.origin,
    };
    const config = {
      method: 'get',
      url: `${baseURL}/postal/cities/xy/somestate`,
      headers,
      validateStatus: false
    };
    const resp = await axios.request(config);
    // console.log(JSON.stringify(resp.data, null, 2));
    expect(resp.status).to.equal(404);
  });

  it('read cities of a non-existing state', async () => {
    const headers = {
      origin: test.input.origin,
    };
    const config = {
      method: 'get',
      url: `${baseURL}/postal/cities/us/somestate`,
      headers,
      validateStatus: false
    };
    const resp = await axios.request(config);
    // console.log(JSON.stringify(resp.data, null, 2));
    expect(resp.status).to.equal(404);
  });

  it('read cities', async () => {
    const headers = {
      origin: test.input.origin,
    };
    const config = {
      method: 'get',
      url: `${baseURL}/postal/cities/uS/Ny`,
      headers,
      validateStatus: false
    };
    const resp = await axios.request(config);
    // console.log(JSON.stringify(resp.data, null, 2));
    expect(resp.status).to.equal(200);
    const states = resp.data;
    expect(states.length).to.equal(1054);
  });

  ['1XU', 'RU', undefined].forEach((countryCode) =>
    it(`add a self postal address with an invalid country code must fail: ${countryCode}`, async () => {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'post',
        url: `${baseURL}/postal/self/address`,
        headers,
        data: {
          rc_token: 'test',
          address: {
            id: 'test-address-id', // mus be ignored
            name: 'test-address-name', // must not be ignored
            is_default: false, // must be set to true as this is the only address
            verification: { // must be ignored
              verified_by: 'me',
              verified_at: 1000,
            },
            fields: {
              country_code: countryCode,
              name_line: 'Mr. Foo Bar',
              organizational_name_line: 'FooBar BV.',
              admin_area: 'NH',
              locality: 'Amsterdam',
              postal_code: '1072AB',
              thoroughfare: 'Jacob van Lennepkade',
              premise: '17A',
            }
          },
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(400);
    })
  );

  it('add self postal address', async () => {
    // there should be no address
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'get',
        url: `${baseURL}/postal/self/address`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      const addresses = resp.data;
      expect(addresses.length).to.equal(0);
    }
    // add an address
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'post',
        url: `${baseURL}/postal/self/address`,
        headers,
        data: {
          rc_token: 'test',
          address: {
            id: 'test-address-id', // mus be ignored
            name: 'test-address-name', // must not be ignored
            is_default: false, // must be set to true as this is the only address
            verification: { // must be ignored
              verified_by: 'me',
              verified_at: 1000,
            },
            fields: {
              country_code: 'NL',
              name_line: 'Mr. Foo Bar',
              organizational_name_line: 'FooBar BV.',
              admin_area: 'NH',
              locality: 'Amsterdam',
              postal_code: '1072AB',
              thoroughfare: 'Jacob van Lennepkade',
              premise: '17A',
            }
          },
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(200);
    }
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'get',
        url: `${baseURL}/postal/self/address`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      const addresses = resp.data;
      expect(addresses.length).to.equal(1);
      expect(addresses[0].id).to.not.equal('test-address-id');
      expect(addresses[0].name).to.equal('test-address-name');
      expect(addresses[0].is_default).to.equal(true);
      expect(addresses[0].verification).to.equal(undefined);
      expect(addresses[0].fields.country_code).to.equal('NL');
      expect(addresses[0].fields.name_line).to.equal('Mr. Foo Bar');
      expect(addresses[0].fields.organizational_name_line).to.equal('FooBar BV.');
      expect(addresses[0].fields.admin_area).to.equal('NH');
      expect(addresses[0].fields.locality).to.equal('Amsterdam');
      expect(addresses[0].fields.postal_code).to.equal('1072AB');
      expect(addresses[0].fields.thoroughfare).to.equal('Jacob van Lennepkade');
      expect(addresses[0].fields.premise).to.equal('17A');
    }
  });

  it('at any time, only one default address exists', async () => {
    // there should be no address
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'get',
        url: `${baseURL}/postal/self/address`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      const addresses = resp.data;
      expect(addresses.length).to.equal(0);
    }
    // add an address. this address will be the default address.
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'post',
        url: `${baseURL}/postal/self/address`,
        headers,
        data: {
          rc_token: 'test',
          address: {
            name: 'address1',
            is_default: false, // must be set to true as this is the only address
            fields: {
              country_code: 'NL',
              name_line: 'Mr. Foo Bar',
              organizational_name_line: 'FooBar BV.',
              admin_area: 'NH',
              locality: 'Amsterdam',
              postal_code: '1072AB',
              thoroughfare: 'Jacob van Lennepkade',
              premise: '17A',
            }
          },
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(200);
    }
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'get',
        url: `${baseURL}/postal/self/address`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      const addresses = resp.data;
      expect(addresses.length).to.equal(1);
      expect(addresses[0].is_default).to.equal(true);
    }
    // add another address but a non-default one.
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'post',
        url: `${baseURL}/postal/self/address`,
        headers,
        data: {
          rc_token: 'test',
          address: {
            name: 'address2', // must not be ignored
            is_default: false, // must be set to true as this is the only address
            fields: {
              country_code: 'NL',
              name_line: 'Mr. Foo Bar',
              organizational_name_line: 'FooBar BV.',
              admin_area: 'NH',
              locality: 'Amsterdam',
              postal_code: '1072AB',
              thoroughfare: 'Jacob van Lennepkade',
              premise: '17B',
            }
          },
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(200);
    }
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'get',
        url: `${baseURL}/postal/self/address`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      const addresses = resp.data;
      expect(addresses.length).to.equal(2);
      expect(addresses[0].is_default).to.equal(true);
      expect(addresses[0].name).to.equal('address1');
      expect(addresses[1].is_default).to.equal(false);
      expect(addresses[1].name).to.equal('address2');
    }
    // add another address and make it the default.
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'post',
        url: `${baseURL}/postal/self/address`,
        headers,
        data: {
          rc_token: 'test',
          address: {
            name: 'address3', // must not be ignored
            is_default: true,
            fields: {
              country_code: 'NL',
              name_line: 'Mr. Foo Bar',
              organizational_name_line: 'FooBar BV.',
              admin_area: 'NH',
              locality: 'Amsterdam',
              postal_code: '1072AB',
              thoroughfare: 'Jacob van Lennepkade',
              premise: '17C',
            }
          },
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(200);
    }
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'get',
        url: `${baseURL}/postal/self/address`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      const addresses = resp.data;
      expect(addresses.length).to.equal(3);
      expect(addresses[0].is_default).to.equal(false);
      expect(addresses[0].name).to.equal('address1');
      expect(addresses[1].is_default).to.equal(false);
      expect(addresses[1].name).to.equal('address2');
      expect(addresses[2].is_default).to.equal(true);
      expect(addresses[2].name).to.equal('address3');
    }
  });

  it('update self postal address', async () => {
    // add an address
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'post',
        url: `${baseURL}/postal/self/address`,
        headers,
        data: {
          rc_token: 'test',
          address: {
            id: 'test-address-id', // mus be ignored
            name: 'test-address-name', // must not be ignored
            is_default: false, // must be set to true as this is the only address
            verification: { // must be ignored
              verified_by: 'me',
              verified_at: 1000,
            },
            fields: {
              country_code: 'NL',
              name_line: 'Mr. Foo Bar',
              organizational_name_line: 'FooBar BV.',
              admin_area: 'NH',
              locality: 'Amsterdam',
              postal_code: '1072AB',
              thoroughfare: 'Jacob van Lennepkade',
              premise: '17A',
            }
          },
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(200);
    }
    // add another address
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'post',
        url: `${baseURL}/postal/self/address`,
        headers,
        data: {
          rc_token: 'test',
          address: {
            id: 'test-address2-id', // mus be ignored
            name: 'test-address2-name', // must not be ignored
            is_default: false, // must be set to false
            verification: { // must be ignored
              verified_by: 'me',
              verified_at: 1000,
            },
            fields: {
              country_code: 'JP',
              name_line: 'Mr. Akita',
              organizational_name_line: 'Akita Co.',
              admin_area: 'Tokyo',
              locality: 'Tokyo',
              postal_code: '9000',
              thoroughfare: 'Shibuya',
              premise: '123',
            }
          },
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(200);
    }
    // id of the second address
    let addressId0, addressId1;
    // read addresses
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'get',
        url: `${baseURL}/postal/self/address`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      const addresses = resp.data;
      expect(addresses.length).to.equal(2);
      expect(addresses[0].id).to.not.equal('test-address-id');
      expect(addresses[0].name).to.equal('test-address-name');
      expect(addresses[0].is_default).to.equal(true);
      expect(addresses[0].verification).to.equal(undefined);
      expect(addresses[0].fields.country_code).to.equal('NL');
      expect(addresses[0].fields.name_line).to.equal('Mr. Foo Bar');
      expect(addresses[0].fields.organizational_name_line).to.equal('FooBar BV.');
      expect(addresses[0].fields.admin_area).to.equal('NH');
      expect(addresses[0].fields.locality).to.equal('Amsterdam');
      expect(addresses[0].fields.postal_code).to.equal('1072AB');
      expect(addresses[0].fields.thoroughfare).to.equal('Jacob van Lennepkade');
      expect(addresses[0].fields.premise).to.equal('17A');
      expect(addresses[1].id).to.not.equal('test-address2-id');
      expect(addresses[1].name).to.equal('test-address2-name');
      expect(addresses[1].is_default).to.equal(false);
      expect(addresses[1].verification).to.equal(undefined);
      expect(addresses[1].fields.country_code).to.equal('JP');
      expect(addresses[1].fields.name_line).to.equal('Mr. Akita');
      expect(addresses[1].fields.organizational_name_line).to.equal('Akita Co.');
      expect(addresses[1].fields.admin_area).to.equal('Tokyo');
      expect(addresses[1].fields.locality).to.equal('Tokyo');
      expect(addresses[1].fields.postal_code).to.equal('9000');
      expect(addresses[1].fields.thoroughfare).to.equal('Shibuya');
      expect(addresses[1].fields.premise).to.equal('123');

      addressId0 = addresses[0].id;
      addressId1 = addresses[1].id;
    }
    // update the address
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'put',
        url: `${baseURL}/postal/self/address`,
        headers,
        data: {
          rc_token: 'test',
          address: {
            id: addressId1, // this field is mandatory
            name: 'test-address-name-2', // must not be ignored
            is_default: true,
            verification: { // must be ignored
              verified_by: 'me',
              verified_at: 1000,
            },
            fields: {
              country_code: 'US',
              name_line: 'Mr. Foo Bar 2',
              organizational_name_line: 'FooBar LTD.',
              admin_area: 'NJ',
              locality: 'New York',
              postal_code: '12345',
              thoroughfare: '5th Avenue',
              premise: '50X',
            }
          },
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(200);
    }
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'get',
        url: `${baseURL}/postal/self/address`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      const addresses = resp.data;
      expect(addresses.length).to.equal(2);
      expect(addresses[0].id).to.equal(addressId0);
      expect(addresses[0].name).to.equal('test-address-name');
      expect(addresses[0].is_default).to.equal(false);
      expect(addresses[0].verification).to.equal(undefined);
      expect(addresses[0].fields.country_code).to.equal('NL');
      expect(addresses[0].fields.name_line).to.equal('Mr. Foo Bar');
      expect(addresses[0].fields.organizational_name_line).to.equal('FooBar BV.');
      expect(addresses[0].fields.admin_area).to.equal('NH');
      expect(addresses[0].fields.locality).to.equal('Amsterdam');
      expect(addresses[0].fields.postal_code).to.equal('1072AB');
      expect(addresses[0].fields.thoroughfare).to.equal('Jacob van Lennepkade');
      expect(addresses[0].fields.premise).to.equal('17A');
      expect(addresses[1].id).to.equal(addressId1);
      expect(addresses[1].name).to.equal('test-address-name-2');
      expect(addresses[1].is_default).to.equal(true);
      expect(addresses[1].verification).to.equal(undefined);
      expect(addresses[1].fields.country_code).to.equal('US');
      expect(addresses[1].fields.name_line).to.equal('Mr. Foo Bar 2');
      expect(addresses[1].fields.organizational_name_line).to.equal('FooBar LTD.');
      expect(addresses[1].fields.admin_area).to.equal('NJ');
      expect(addresses[1].fields.locality).to.equal('New York');
      expect(addresses[1].fields.postal_code).to.equal('12345');
      expect(addresses[1].fields.thoroughfare).to.equal('5th Avenue');
      expect(addresses[1].fields.premise).to.equal('50X');
    }
  });

  [ 'xyA', 'RU' ].forEach((countryCode) =>
    it(`update self postal address must fail when providing a bad country code: ${countryCode}`, async () => {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'put',
        url: `${baseURL}/postal/self/address`,
        headers,
        data: {
          rc_token: 'test',
          address: {
            id: 'non-existing-id',
            name: 'test-address-name-2',
            is_default: true,
            verification: { // must be ignored
              verified_by: 'me',
              verified_at: 1000,
            },
            fields: {
              country_code: countryCode,
              name_line: 'Mr. Foo Bar 2',
              organizational_name_line: 'FooBar LTD.',
              admin_area: 'NJ',
              locality: 'New York',
              postal_code: '12345',
              thoroughfare: '5th Avenue',
              premise: '50X',
            }
          },
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(400);
    })
  );

  it('update self postal address must fail when acting on a non-existing address', async () => {
    const headers = {
      origin: test.input.origin,
    };
    headers[tokenHeaderKey] = token;
    const config = {
      method: 'put',
      url: `${baseURL}/postal/self/address`,
      headers,
      data: {
        rc_token: 'test',
        address: {
          id: 'non-existing-id',
          name: 'test-address-name-2',
          is_default: true,
          verification: { // must be ignored
            verified_by: 'me',
            verified_at: 1000,
          },
          fields: {
            country_code: 'US',
            name_line: 'Mr. Foo Bar 2',
            organizational_name_line: 'FooBar LTD.',
            admin_area: 'NJ',
            locality: 'New York',
            postal_code: '12345',
            thoroughfare: '5th Avenue',
            premise: '50X',
          }
        },
      },
      validateStatus: false
    };
    const resp = await axios.request(config);
    expect(resp.status).to.equal(404);
  });

  it('delete a self postal address', async () => {
    // add an address
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'post',
        url: `${baseURL}/postal/self/address`,
        headers,
        data: {
          rc_token: 'test',
          address: {
            id: 'test-address-id', // mus be ignored
            name: 'test-address-name', // must not be ignored
            is_default: false, // must be set to true as this is the only address
            verification: { // must be ignored
              verified_by: 'me',
              verified_at: 1000,
            },
            fields: {
              country_code: 'NL',
              name_line: 'Mr. Foo Bar',
              organizational_name_line: 'FooBar BV.',
              admin_area: 'NH',
              locality: 'Amsterdam',
              postal_code: '1072AB',
              thoroughfare: 'Jacob van Lennepkade',
              premise: '17A',
            }
          },
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(200);
    }
    // add another address
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'post',
        url: `${baseURL}/postal/self/address`,
        headers,
        data: {
          rc_token: 'test',
          address: {
            id: 'test-address2-id', // mus be ignored
            name: 'test-address2-name', // must not be ignored
            is_default: false, // must be set to false
            verification: { // must be ignored
              verified_by: 'me',
              verified_at: 1000,
            },
            fields: {
              country_code: 'JP',
              name_line: 'Mr. Akita',
              organizational_name_line: 'Akita Co.',
              admin_area: 'Tokyo',
              locality: 'Tokyo',
              postal_code: '9000',
              thoroughfare: 'Shibuya',
              premise: '123',
            }
          },
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(200);
    }
    // id of the second address
    let addressId0, addressId1;
    // read addresses
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'get',
        url: `${baseURL}/postal/self/address`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      const addresses = resp.data;
      expect(addresses.length).to.equal(2);
      expect(addresses[0].id).to.not.equal('test-address-id');
      expect(addresses[0].name).to.equal('test-address-name');
      expect(addresses[0].is_default).to.equal(true);
      expect(addresses[0].verification).to.equal(undefined);
      expect(addresses[0].fields.country_code).to.equal('NL');
      expect(addresses[0].fields.name_line).to.equal('Mr. Foo Bar');
      expect(addresses[0].fields.organizational_name_line).to.equal('FooBar BV.');
      expect(addresses[0].fields.admin_area).to.equal('NH');
      expect(addresses[0].fields.locality).to.equal('Amsterdam');
      expect(addresses[0].fields.postal_code).to.equal('1072AB');
      expect(addresses[0].fields.thoroughfare).to.equal('Jacob van Lennepkade');
      expect(addresses[0].fields.premise).to.equal('17A');
      expect(addresses[1].id).to.not.equal('test-address2-id');
      expect(addresses[1].name).to.equal('test-address2-name');
      expect(addresses[1].is_default).to.equal(false);
      expect(addresses[1].verification).to.equal(undefined);
      expect(addresses[1].fields.country_code).to.equal('JP');
      expect(addresses[1].fields.name_line).to.equal('Mr. Akita');
      expect(addresses[1].fields.organizational_name_line).to.equal('Akita Co.');
      expect(addresses[1].fields.admin_area).to.equal('Tokyo');
      expect(addresses[1].fields.locality).to.equal('Tokyo');
      expect(addresses[1].fields.postal_code).to.equal('9000');
      expect(addresses[1].fields.thoroughfare).to.equal('Shibuya');
      expect(addresses[1].fields.premise).to.equal('123');

      addressId0 = addresses[0].id;
      addressId1 = addresses[1].id;
    }
    // delete the first address
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'delete',
        url: `${baseURL}/postal/self/address`,
        headers,
        data: {
          rc_token: 'test',
          address_id: addressId0,
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(200);
    }
    // read addresses
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'get',
        url: `${baseURL}/postal/self/address`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      const addresses = resp.data;
      expect(addresses.length).to.equal(1);
      expect(addresses[0].id).to.equal(addressId1);
      expect(addresses[0].name).to.equal('test-address2-name');
      expect(addresses[0].is_default).to.equal(false);
      expect(addresses[0].verification).to.equal(undefined);
      expect(addresses[0].fields.country_code).to.equal('JP');
      expect(addresses[0].fields.name_line).to.equal('Mr. Akita');
      expect(addresses[0].fields.organizational_name_line).to.equal('Akita Co.');
      expect(addresses[0].fields.admin_area).to.equal('Tokyo');
      expect(addresses[0].fields.locality).to.equal('Tokyo');
      expect(addresses[0].fields.postal_code).to.equal('9000');
      expect(addresses[0].fields.thoroughfare).to.equal('Shibuya');
      expect(addresses[0].fields.premise).to.equal('123');
    }
  });

  it('delete self postal address must fail when acting on a non-existing address', async () => {
    const headers = {
      origin: test.input.origin,
    };
    headers[tokenHeaderKey] = token;
    const config = {
      method: 'delete',
      url: `${baseURL}/postal/self/address`,
      headers,
      data: {
        rc_token: 'test',
        address_id: 'non-existing-id',
      },
      validateStatus: false
    };
    const resp = await axios.request(config);
    expect(resp.status).to.equal(404);
  });

  it('retrieve a non-existing address', async () => {
    const headers = {
      origin: test.input.origin,
    };
    headers[tokenHeaderKey] = token;
    const config = {
      method: 'get',
      url: `${baseURL}/postal/address/non-existing-id`,
      headers,
      validateStatus: false
    };
    const resp = await axios.request(config);
    // console.log(JSON.stringify(resp.data, null, 2));
    expect(resp.status).to.equal(404);
  });

  it('retrieve an address by id', async () => {
    // add an address
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'post',
        url: `${baseURL}/postal/self/address`,
        headers,
        data: {
          rc_token: 'test',
          address: {
            id: 'test-address-id', // mus be ignored
            name: 'test-address-name', // must not be ignored
            is_default: false, // must be set to true as this is the only address
            verification: { // must be ignored
              verified_by: 'me',
              verified_at: 1000,
            },
            fields: {
              country_code: 'NL',
              name_line: 'Mr. Foo Bar',
              organizational_name_line: 'FooBar BV.',
              admin_area: 'NH',
              locality: 'Amsterdam',
              postal_code: '1072AB',
              thoroughfare: 'Jacob van Lennepkade',
              premise: '17A',
            }
          },
        },
        validateStatus: false
      };
      const resp = await axios.request(config);
      expect(resp.status).to.equal(200);
    }
    let addressId;
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'get',
        url: `${baseURL}/postal/self/address`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      const addresses = resp.data;
      addressId = addresses[0].id;
    }
    {
      const headers = {
        origin: test.input.origin,
      };
      headers[tokenHeaderKey] = token;
      const config = {
        method: 'get',
        url: `${baseURL}/postal/address/${addressId}`,
        headers,
        validateStatus: false
      };
      const resp = await axios.request(config);
      // console.log(JSON.stringify(resp.data, null, 2));
      expect(resp.status).to.equal(200);
      const address = resp.data;
      expect(address.id).to.not.equal('test-address-id');
      expect(address.name).to.equal('test-address-name');
      expect(address.is_default).to.equal(true);
      expect(address.verification).to.equal(undefined);
      expect(address.fields.country_code).to.equal('NL');
      expect(address.fields.name_line).to.equal('Mr. Foo Bar');
      expect(address.fields.organizational_name_line).to.equal('FooBar BV.');
      expect(address.fields.admin_area).to.equal('NH');
      expect(address.fields.locality).to.equal('Amsterdam');
      expect(address.fields.postal_code).to.equal('1072AB');
      expect(address.fields.thoroughfare).to.equal('Jacob van Lennepkade');
      expect(address.fields.premise).to.equal('17A');
    }
  });
});
