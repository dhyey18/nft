const ObjectId = require('mongodb').ObjectID;
const { service: mongo } = require('../mongo/service');
const logger = require('../../../logger');

const _trimApp = (app) => {
  app._id = undefined;
  app._projectId = undefined;
  app.projectId = undefined;
  app.emailVerificationEmailTemplate = undefined;
  if (app.project) {
    app.project._id = undefined;
  }
  if (app.projectApps) {
    app.projectApps.forEach((app2) => {
      _trimApp(app2);
    });
  }
};

const findAppById = (id) =>
  new Promise((resolve, reject) => {
    mongo.txCollection('apps', (client, session, apps) => {
      apps.aggregate(
        [
          { $match: { _id: new ObjectId(id) } },
          { $addFields: {
            projectId: {
              $cond: [
                { $eq: [ { $ifNull: [ '$_projectId' , 0 ] }, 0 ] },
                '000000000000000', // non-existing value
                '$_projectId',
              ]
            }
          }},
          { $lookup: {
            from:  'projects',
            localField: 'projectId',
            foreignField: '_id',
            as: 'projects',
          }},
          {
            $lookup: {
              from: 'apps',
              localField: 'projectId',
              foreignField: '_projectId',
              as: 'projectApps',
            },
          },
        ]
      ).toArray((err, results) => {
        if (err) {
          reject(err);
          return;
        }
        const app = results[0];
        if (!app) {
          resolve(app);
          return;
        }
        if (app.projects.length) {
          app.project = app.projects[0];
          app.projects = undefined;
        }
        app.projectApps = app.projectApps.filter((app2) => !app2._id.equals(app._id));
        resolve(app);
      });
    });
  });

const findAppByOrigin = (origin) =>
  new Promise((resolve, reject) => {
    mongo.txCollection('apps', (client, session, apps) => {
      apps.aggregate(
        [
          { $addFields: { 'currentOrigin': '$origins' } },
          { $unwind: '$currentOrigin' },
          { $match: { 'currentOrigin': origin } },
          { $addFields: {
            projectId: {
              $cond: [
                { $eq: [ { $ifNull: [ '$_projectId' , 0 ] }, 0 ] },
                '000000000000000', // non-existing value
                '$_projectId',
              ]
            }
          }},
          { $lookup: {
            from:  'projects',
            localField: 'projectId',
            foreignField: '_id',
            as: 'projects',
          }},
          {
            $lookup: {
              from: 'apps',
              localField: 'projectId',
              foreignField: '_projectId',
              as: 'projectApps',
            },
          },
        ]
      ).toArray((err, results) => {
        if (err) {
          reject(err);
          return;
        }
        // logger.debug(results);
        if (results.length === 1) {
          const app = results[0];
          if (!app.projects || !app.projects.length) {
            logger.warn(results);
            reject({
              reason: 500,
              error: 'no project is found',
            });
            return;
          }
          if (app.projects.length > 1) {
            logger.warn(results);
            reject({
              reason: 500,
              error: 'more than one project found for the app',
            });
            return;
          }
          app.project = app.projects[0];
          app.projects = undefined;
          app.projectApps = app.projectApps.filter((app2) => !app2._id.equals(app._id));
          resolve(app);
        } else if (!results.length) {
          reject({
            reason: 400,
            error: 'could not detect the app'
          });
          return;
        } else {
          logger.warn(results);
          reject({
            reason: 500,
            error: 'detected more than one app'
          });
          return;
        }
      });
    });
  });

module.exports = {
  dao: {
    _trimApp,
    findAppById,
    findAppByOrigin,
  }
};
