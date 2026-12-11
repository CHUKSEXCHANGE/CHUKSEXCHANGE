const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cors());

app.get('/', (req,res)=> res.send("CHUKSEXCHANGE Backend is Live!"));

app.post('/withdraw', async (req,res)=>{
  const { amountNGN, bankCode, accountNumber, accountName } = req.body;
  try{
    let recip = await axios.post('https://api.paystack.co/transferrecipient',
      { type:"nuban", name:accountName, account_number:accountNumber, bank_code:bankCode },
      { headers:{ Authorization: `Bearer ${process.env.PAYSTACK_SECRET}` } }
    );
    let transfer = await axios.post('https://api.paystack.co/transfer',
      { source:"balance", amount: amountNGN*100, recipient: recip.data.data.recipient_code },
      { headers:{ Authorization: `Bearer ${process.env.PAYSTACK_SECRET}` } }
    );
    res.json({success:true, data: transfer.data});
  }catch(e){
    res.json({success:false, error: e.response?.data || e.message});
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log("Running on "+PORT));
