const { createLogger, format, transports } = require('winston');
const path = require('path');

const PROJECT_ROOT = path.join(__dirname, '..');

let logger;

const getLogger = () => {
  return logger;
};

const getStackInfo = (stackIndex) => {
  // get call stack, and analyze it
  // get all file, method, and line numbers
  var stacklist = (new Error()).stack.split('\n').slice(3);

  // stack trace format:
  // http://code.google.com/p/v8/wiki/JavaScriptStackTraceApi
  // do not remove the regex expressions to outside of this method (due to a BUG in node.js)
  var stackReg = /at\s+(.*)\s+\((.*):(\d*):(\d*)\)/gi;
  var stackReg2 = /at\s+()(.*):(\d*):(\d*)/gi;

  var s = stacklist[stackIndex] || stacklist[0];
  var sp = stackReg.exec(s) || stackReg2.exec(s);

  if (sp && sp.length === 5) {
    return {
      method: sp[1],
      relativePath: path.relative(PROJECT_ROOT, sp[2]),
      line: sp[3],
      pos: sp[4],
      file: path.basename(sp[2]),
      stack: stacklist.join('\n')
    };
  }
};

const formatLogArguments = (args) => {
  args = Array.prototype.slice.call(args);
  var stackInfo = getStackInfo(1);
  if (stackInfo) {
    // get file path relative to project root
    var calleeStr = stackInfo.relativePath + ':' + stackInfo.line;
    if (typeof (args[0]) === 'string') {
      args[0] = calleeStr + '|' + args[0];
    } else if (args[0].message && args[0].stack) {
      args[0] = calleeStr + '|' + args[0].stack;
    } else {
      args[0] = calleeStr + '|' +
        (process.env.LOG_PRETTY_JSON ? JSON.stringify(args[0], null, 2) :
          JSON.stringify(args[0]));
    }
  }
  return args;
};

const init = async () => {

  const logLevel = process.env.LOG_LEVEL;
  if (!logLevel) {
    console.error('LOG_LEVEL is not set');
    process.exit(1);
  }

  const wLogger = createLogger({
    level: process.env.LOG_LEVEL || 'debug',
    format: format.combine(
      format.timestamp({
        format: 'YYYY-MM-DD HH:mm:ss.SSSSS Z'
      }),
      format.errors({ stack: true }),
      format.printf((logEntry) => {
        let line, msg;
        // console.log(logEntry);
        const tokens = logEntry.message.split('|').map((e) => e.trim());
        if (tokens.length == 2) {
          line = tokens[0];
          msg = tokens[1];
        } else {
          line = undefined;
          msg = logEntry.message;
        }
        if (process.env.LOG_OUTPUT_JSON) {
          return JSON.stringify({
            ts: logEntry.timestamp,
            lvl: logEntry.level,
            line,
            msg,
          });
        }
        return `${logEntry.timestamp}  ${logEntry.level.toUpperCase().padEnd(6, ' ')}  (${line}) ${msg}`;
      })
    ),
    defaultMeta: { service: 'thekiss-services' },
    transports: [
      // new transports.File({ filename: 'quick-start-error.log', level: 'error' }),
      // new transports.File({ filename: 'quick-start-combined.log' }),
      new transports.Console(),
    ]
  });

  wLogger.stream = {
    write: function (message) {
      wLogger.info(message);
    }
  };

  logger = {};
  logger.debug = function () {
    wLogger.debug.apply(wLogger, formatLogArguments(arguments));
  };
  logger.verbose = function () {
    wLogger.verbose.apply(wLogger, formatLogArguments(arguments));
  };
  logger.info = function () {
    wLogger.info.apply(wLogger, formatLogArguments(arguments));
  };
  logger.warn = function () {
    wLogger.warn.apply(wLogger, formatLogArguments(arguments));
  };
  logger.error = function () {
    wLogger.error.apply(wLogger, formatLogArguments(arguments));
  };
  logger.info('logger service initialized');
};

const loggerService = {
  init,
  getLogger,
};

module.exports = loggerService;
