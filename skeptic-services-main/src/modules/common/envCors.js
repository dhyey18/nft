const readConfig = () => {
  const corsAllowedOrigin = process.env.CORS_AC_ALLOWED_ORIGIN;
  const corsAllowedMethods = process.env.CORS_AC_ALLOWED_METHODS;
  const corsAllowedHeaders = process.env.CORS_AC_ALLOWED_HEADERS;
  const corsAllowCreds = process.env.CORS_AC_ALLOW_CREDS;

  if (!corsAllowedOrigin) {
    console.log('CORS_AC_ALLOWED_ORIGIN is not set');
    process.exit(1);
  }
  if (!corsAllowedMethods) {
    console.log('CORS_AC_ALLOWED_METHODS is not set');
    process.exit(1);
  }
  if (!corsAllowedHeaders) {
    console.log('CORS_AC_ALLOWED_HEADERS is not set');
    process.exit(1);
  }
  if (!corsAllowCreds) {
    console.log('CORS_AC_ALLOW_CREDS is not set');
    process.exit(1);
  }

  return {
    allowedOrigin: corsAllowedOrigin,
    allowedHeaders: corsAllowedHeaders,
    allowedMethods: corsAllowedMethods,
    allowCreds: corsAllowCreds.toLowerCase() === 'true',
  };
};

exports.readConfig = readConfig;
