
const createServiceUnavailableError = (message = 'TheKiss services are not available at the moment') => {
  const err = new Error(message);
  err.status = 503;
  return err;
};

const maintenanceMiddleware = async (req, res, next) => {
  if (process.env.OPERATION_MODE?.toLowerCase() === 'maintenance') {
    let origins = [];
    if (process.env.MAINTENANCE_WHITELISTED_DOMAINS) {
      origins = process.env.MAINTENANCE_WHITELISTED_DOMAINS
        .split(',').map((item) => `https://${item.trim().toLowerCase()}`);
    }
    if (origins.findIndex((origin) =>
      origin === req.headers.origin?.toLowerCase().trim()) >= 0) {
      return next();
    }
    return next(createServiceUnavailableError());
  }
  next();
};

module.exports = maintenanceMiddleware;
