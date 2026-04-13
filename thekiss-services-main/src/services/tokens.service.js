const fs = require('fs');
const axios = require('axios');
const crypto = require('crypto');

const dbService = require('./db.service');
const onChainService = require('./onchain.service');
const messagingService = require('./messaging.service');
const s3Service = require('./s3.service');
const skepticService = require('./skeptic.service');
const { getLogger } = require('./logger.service');

let thekissDB = {};

const init = async () => {
  /*{
    const dbStr = fs.readFileSync('./thekiss.json');
    thekissDB.db = JSON.parse(dbStr);
    getLogger().info('the kiss db is loaded');
  }*/
  try {
    const dbStr = await s3Service.downloadFile(process.env.S3_BUCKET || 'thekiss-reveal', 'thekiss.json');
    thekissDB.db = JSON.parse(dbStr);
    getLogger().info('the kiss db is loaded from S3');
  } catch (e) {
    getLogger().warn('S3 thekiss.json unavailable — using empty stub for local dev');
    // Stub so downstream code doesn't crash on thekissDB.db.ordsMap[...]
    thekissDB.db = { ordsMap: {} };
  }
  {
    const dbStr = fs.readFileSync('./tiles2.json');
    thekissDB.tiles2DB = JSON.parse(dbStr);
    getLogger().info('tiles2 db is loaded');
  }
};

const getNow = () => {
  return Math.floor(new Date().getTime() / 1000);
};

const getReferenceFromEmail = (email) => {
  return crypto.
    createHash('sha256').
    update(email).
    digest('base64').
    slice(6, 14).
    replace(/\+/g, '1').
    replace(/\//g, '6').
    replace(/=/g, '8');
};

const getArtDropContracts = () => {
  return {
    chain: process.env.CHAIN.toLowerCase(),
    network: process.env.NETWORK.toLowerCase(),
    artDrop: process.env.ART_DROP_CONTRACT.toLowerCase(),
    paymentAdapter: process.env.PAYMENT_ADAPTER_CONTRACT.toLowerCase(),
  };
};

const checkOwner = async (callerAddress, tokenId) => {
  if (!callerAddress) {
    return;
  }
  const contracts = await getArtDropContracts();
  const owner = await onChainService.ownerOf(contracts.artDrop, tokenId);
  if (owner !== callerAddress) {
    getLogger().error(`invalid owner. original owner is ${owner} but the caller is ${callerAddress}`);
    const error = new Error('not the owner');
    error.status = 401;
    throw error;
  }
};

const getTokenInfo = async (tokenId) => {
  try {
    let contract;
    const contracts = await getArtDropContracts();
    const owner = await onChainService.ownerOf(contracts.artDrop, tokenId);
    let tokenURI = await onChainService.tokenURI(contracts.artDrop, tokenId);
    if (tokenURI.startsWith('Qm')) {
      tokenURI = `https://arteq.mypinata.cloud/ipfs/${tokenURI}`;
    }
    const md = await axios.get(tokenURI);
    return {
      owner,
      contract,
      tokenId,
      tokenURI,
      tokenURIData: md.data
    };
  } catch (err) {
    console.log(err);
    getLogger().error(err);
    throw err;
  }
};

const getRandomDedications = async (count = 3) => {
  let dedications;
  await dbService.tx(async (client) => {
    dedications = await client.query(
      `SELECT
        token_id,
        from_who,
        to_whom,
        message
       FROM dedications
       WHERE is_public = true AND message IS NOT NULL AND from_who IS NOT NULL
       ORDER BY RANDOM()
       LIMIT $1`,
      [count]);
    if (dedications.rows.length === 0) {
      dedications = { rows: [] };
      return;
    }
  });
  if (!dedications) {
    return null;
  }

  const dedicationRows = dedications.rows.map(d => ({...d, ordinal_id: thekissDB.db.ordsMap[d.token_id]}));

  return dedicationRows;
};

const getDedicationByTokenId = async (callerAddress, tokenId) => {
  await checkOwner(callerAddress, tokenId);
  let dedication;
  await dbService.tx(async (client) => {
    let dedications = await client.query(
      `SELECT from_who, to_whom, message, email, reference, is_public
       FROM dedications
       WHERE token_id = $1`,
      [tokenId]);
    if (dedications.rows.length === 0) {
      dedication = null;
      return;
    }
    dedication = dedications.rows[0];
  });
  if (!dedication) {
    return null;
  }
  return {
    from: dedication.from_who,
    to: dedication.to_whom,
    message: dedication.message,
    email: dedication.email,
    reference: dedication.reference,
    is_public: dedication.is_public,
  };
};

const getDedicationByReference = async (reference) => {
  let dedication;
  await dbService.tx(async (client) => {
    let dedications = await client.query(
      `SELECT token_id, from_who, to_whom, message, email, reference, is_public
       FROM dedications
       WHERE reference = $1`,
      [reference]);
    if (dedications.rows.length === 0) {
      dedication = null;
      return;
    }
    dedication = dedications.rows[0];
  });
  if (!dedication) {
    return null;
  }
  const tokenInfo = await getTokenInfo(dedication.token_id);
  return {
    from: dedication.from_who,
    to: dedication.to_whom,
    message: dedication.message,
    email: dedication.email,
    reference: dedication.reference,
    is_public: dedication.is_public,
    tokenInfo,
  };
};

const setDedication = async (callerAddress, tokenId, { from, to, message, email, isPublic }) => {
  await checkOwner(callerAddress, tokenId);
  const now = getNow();
  const reference = getReferenceFromEmail(email);
  getLogger().verbose(`new reference is: ${reference}`);
  await dbService.tx(async (client) => {
    await client.query(
      `INSERT INTO dedications (
         token_id,
         from_who,
         to_whom,
         message,
         email,
         reference,
         insert_ts,
         last_update_ts,
         is_public
       ) VALUES (
         $1,
         $2,
         $3,
         $4,
         $5,
         $6,
         $7,
         $8,
         $9
       ) ON CONFLICT (token_id) DO UPDATE
       SET
         from_who = EXCLUDED.from_who,
         to_whom = EXCLUDED.to_whom,
         message = EXCLUDED.message,
         email = EXCLUDED.email,
         reference = EXCLUDED.reference,
         last_update_ts = EXCLUDED.last_update_ts,
         is_public = EXCLUDED.is_public
      `,
      [
        tokenId,
        from,
        to,
        message,
        email,
        reference,
        now,
        now,
        isPublic
      ]
    );
  });
  const url = `https://thekiss.art/dedications/${reference}`;
  try {
    await messagingService.sendTemplatedEmail({
      from: 'The Kiss NFT Support <support@thekiss.art>',
      tos: [ email ],
      template: 'YouHaveBeenGiftedTheKiss',
      data: { url },
    });
    getLogger().verbose('email is sent');
  } catch (err) {
    getLogger().error(err);
  }
  return reference;
};

const deleteDedication = async (callerAddress, tokenId) => {
  await checkOwner(callerAddress, tokenId);
  await dbService.tx(async (client) => {
    await client.query(
      `DELETE FROM dedicatios
       WHERE token_id = $2
      `,
      [tokenId]
    );
  });
};

const search = (queries) => {
  return new Promise((resolve) => {
    skepticService.searchTFML(queries)
      .then((result) => {
        const identities = result.records.map((record) => {
          return {
            address: record.crypto_addresses[0].address,
            title: record.title,
            first_name: record.first_name,
            middle_name: record.middle_name,
            last_name: record.last_name,
          };
        });
        resolve(identities);
      });
  });
};

const tokensService = {
  init,
  search,
  thekissDB,
  getTokenInfo,
  setDedication,
  deleteDedication,
  getRandomDedications,
  getArtDropContracts,
  getDedicationByTokenId,
  getDedicationByReference,
};

module.exports = tokensService;
