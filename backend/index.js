const express = require('express');
const { ethers } = require('ethers');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const nonces = new Map();

app.get('/api/nonce', (req, res) => {
  const { address } = req.query;
  const nonce = Math.floor(Math.random() * 1000000).toString();
  nonces.set(address.toLowerCase(), nonce);
  res.json({ nonce });
});

app.post('/api/verify', (req, res) => {
  const { address, signature, nonce } = req.body;
  const message = `I am signing into this app with nonce: ${nonce}`;
  const recoveredAddress = ethers.verifyMessage(message, signature);
  if (recoveredAddress.toLowerCase() === address.toLowerCase()) {
    nonces.delete(address.toLowerCase());
    res.json({ success: true, message: "User verified and created" });
  } else {
    res.status(401).json({ success: false, message: "Invalid signature" });
  }
});

app.listen(5000, () => console.log('Server running on port 5000'));