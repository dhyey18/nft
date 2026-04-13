const createResponse = (ok, data, message) => {
  if (typeof ok !== 'boolean') {
    throw new Error('\'ok\' status must be a boolean');
  }
  return ({
    ok,
    [ok ? 'results' : 'errors']: data,
    message
  });
};

const now = () => {
  return Math.floor(new Date().getTime() / 1000);
};


const sumBy = (arrOfObj, key) => arrOfObj.reduce((acc, curr) => acc + Number(curr[key]), 0);

function getRandomProperty(obj) {
  const keys = Object.keys(obj);

  return keys[Math.floor(Math.random() * keys.length)];
}

module.exports = {
  now,
  sumBy,
  createResponse,
  getRandomProperty,
};
