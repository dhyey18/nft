const { createResponse } = require('../../helpers');

const MUI_LICENSE = '198bbef8f68ee396f4708be26ee7dacdTz00OTU2OSxFPTE2OTI4NjQ3NjQ4MDAsUz1wcm8sTE09c3Vic2NyaXB0aW9uLEtWPTI=';

const getMuiLicense = (req, res) => {
  res.json(createResponse(true, MUI_LICENSE));
};


module.exports = {
  getMuiLicense,
};