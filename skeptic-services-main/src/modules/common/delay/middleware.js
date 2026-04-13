module.exports = function (delayAmountMs) {
  return function (req, res, next) {
    setTimeout(next, delayAmountMs);
  }
}
