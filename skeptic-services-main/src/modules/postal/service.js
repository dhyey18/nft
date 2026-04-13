const { Country, State, City } = require('country-state-city');
const { makeFieldsSnakeCase } = require('../common/utils');
const { dao: postalDao } = require('../common/dao/postal');
const logger = require('../../logger');

const _getExcludedCountries = (app) => {
  let result = [];
  if (app.excludedCountries) {
    result = result.concat(app.excludedCountries.map((c) => c.toUpperCase()));
  }
  if (app.project?.excludedCountries) {
    result = result.concat(app.project.excludedCountries.map((c) => c.toUpperCase()));
  }
  result = result.filter((e, pos) => {
    return result.indexOf(e) == pos;
  });
  // logger.info(result);
  return result;
};

const init = async () => {
};

const _validateCountry = (app, countryCode) => {
  const excludedCountries = _getExcludedCountries(app);
  if (excludedCountries.includes(countryCode.toUpperCase())) {
    throw {
      status: 400,
      message: 'country is excluded',
    };
  }
};

const getCountries = async (app) => {
  const excludedCountries = _getExcludedCountries(app);
  return Country.getAllCountries().filter(
    (country) => !excludedCountries.includes(country.isoCode.toUpperCase()));
};

const getStatesByCountry = async (app, countryCode) => {
  _validateCountry(app, countryCode);
  return State.getStatesOfCountry(countryCode.toUpperCase());
};

const getPostalCitiesByCountryAndState = async (app, countryCode, stateCode) => {
  _validateCountry(app, countryCode);
  return City.getCitiesOfState(countryCode.toUpperCase(), stateCode.toUpperCase());
};

const addSelfPostalAddress = async (authToken, app, address) => {
  _validateCountry(app, address.fields.countryCode);
  await postalDao.addPostalAddress(authToken.identityId, address);
};

const updateSelfPostalAddress = async (authToken, app, address) => {
  _validateCountry(app, address.fields.countryCode);
  await postalDao.updatePostalAddress(authToken.identityId, address);
};

const deleteSelfPostalAddress = async (authToken, addressId) => {
  await postalDao.deletePostalAddress(authToken.identityId, addressId);
};

const getSelfPostalAddresses = async (authToken) => {
  const addresses = await postalDao.getPostalAddresses(authToken.identityId);
  return addresses.map((address) => makeFieldsSnakeCase(address));
};

const getPostalAddressById = async (addressId) => {
  const address = await postalDao.getPostalAddressById(addressId);
  return makeFieldsSnakeCase(address);
};

module.exports = {
  service: {
    init,
    getCountries,
    getStatesByCountry,
    getPostalCitiesByCountryAndState,
    addSelfPostalAddress,
    updateSelfPostalAddress,
    deleteSelfPostalAddress,
    getSelfPostalAddresses,
    getPostalAddressById,
  }
};
