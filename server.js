const express = require('express');
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cors());

let withdraws = [];

app.get('/', (req, res) => res.send('ChuksExchange Backend Live - Manual Mode ✅'));

// User sends withdraw request - save am, no Paystack
app.post('/withdraw', (req, res) => {
  const { amountNGN, bankCode, accountNumber, accountName } = req.body;
  const data = { id: Date.now(), amount: amountNGN, bankCode, accountNumber, accountName, date: new Date().toLocaleString(), status: 'Pending' };
  withdraws.push(data);
  res.json({ success: true, request: data });
});

// Admin sees all withdraws
app.get('/withdraw-requests', (req, res) => {
  res.json(withdraws);
});

// Admin marks as paid
app.post('/mark-paid', (req, res) => {
  const { id } = req.body;
  let r = withdraws.find(x => x.id == id);
  if(r) r.status = 'Paid';
  res.json({ success: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Running on ' + PORT));
