const db = require('../../services/db.service');

const getRewardDefs = async () =>
  new Promise((resolve) => {
    db.tx(async (client) => {
      const result = await client.query(
        `
          SELECT * FROM reward_defs ORDER BY insert_ts DESC
        `
      );
      resolve(result?.rows);
    });
  });

const updateRewardDef = async (id, newDef) =>
  new Promise((resolve) => {
    db.tx(async (client) => {
      try {
        const currentDef = await client.query(
          `
            SELECT * FROM reward_defs WHERE id = $1
          `,
          [id]
        );
        if (!currentDef?.rows?.length) {
          console.log('reward-def not found');
          throw new Error('reward-def not found');
        }
        const updatedRow = await client.query(
          `
            UPDATE reward_defs
            SET
              code = $1,
              procedure = $2,
              args = $3,
              title = $4,
              description = $5,
              active = $6,
              claimable = $7,
              postal_address_required = $8
            WHERE id = $9
            RETURNING *
          `,
          [
            newDef.code,
            newDef.procedure,
            newDef.args,
            newDef.title,
            newDef.description,
            newDef.active,
            newDef.claimable,
            newDef.postal_address_required,
            id,
          ]);
        resolve(updatedRow?.rows?.[0]);
      } catch (err) {
        console.error(err);
      }
    });
  });

const createRewardDef = async (newDef) =>
  new Promise((resolve) => {
    db.tx(async (client) => {
      const results = await client.query(
        `
          INSERT INTO reward_defs(
            code,
            procedure,
            args,
            title,
            description,
            active,
            claimable,
            postal_address_required
          ) VALUES (
            $1,
            $2,
            $3,
            $4,
            $5,
            $6,
            $7,
            $8,
          )
          RETURNING *
        `,
        [
          newDef.code,
          newDef.procedure,
          newDef.args,
          newDef.title,
          newDef.description,
          newDef.active,
          newDef.claimable,
          newDef.postal_address_required,
        ]);
      resolve(results);
    });
  });

module.exports = {
  getRewardDefs,
  updateRewardDef,
  createRewardDef,
};
