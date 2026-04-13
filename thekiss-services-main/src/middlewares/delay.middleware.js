module.exports = function (delayAmount) {
  return function (req, res, next) {
    setTimeout(next, delayAmount);
  };
};
