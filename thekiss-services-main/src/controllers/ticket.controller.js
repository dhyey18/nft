const ticketService = require('../services/ticket.service');

const getMyCode = async (req, resp) => {
  try {
    const myCode = await ticketService.getMyCode(
      req.session.authToken,
      req.session.walletAddress,
    );
    resp.json(myCode);
  } catch (err) {
    console.log(err);
    if (err.status) {
      resp.sendStatus(err.status);
    } else {
      resp.sendStatus(500);
    }
  }
};

const ticketController = {
  getMyCode,
};

module.exports = ticketController;
