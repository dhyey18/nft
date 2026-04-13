const statisticsPaymentTemplate = ({payments}) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Statistics Payments</title>
      <style>
        html, body {
          font-family: Arial;
          font-size: 14px;
        }
        table, th, td {
          border: 1px solid black;
          padding: 0 5px;
          border-collapse: collapse;
        }
        th {
          padding: 10px 5px;
        }
      </style>
    </head>
    <body>
      <table>
        <thead>
          <tr>
            <th>order_id</th>
            <th>wallet_address</th>
            <th>chain</th>
            <th>type</th>
            <th>crypto_tx_hash</th>
            <th>fiat_payment_details</th>
            <th>fiat_status_message</th>
            <th>payment_ts</th>
          </tr>
        </thead>
        <tbody>
          ${payments.map((payment) => `
            <tr>
              <td>${payment.order_id}</td>
              <td>${payment.wallet_address}</td>
              <td>${payment.chain}</td>
              <td>${payment.type}</td>
              <td>${payment.crypto_tx_hash}</td>
              <td>${payment.fiat_payment_details}</td>
              <td>${payment.fiat_status_message}</td>
              <td class="date">${payment.payment_ts * 1e3}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      <script>
        [...document.querySelectorAll(".date")].forEach(el => el.textContent = new Date(+el.textContent).toLocaleString());
      </script>
    </body>
    </html>
  `;
};

module.exports = {
  statisticsPaymentTemplate,
};
