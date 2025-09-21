const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());

let wallet = { user: "demo", balance: 0 };

// Wallet balance dekhne ke liye
app.get("/api/wallet", (req, res) => {
  res.json(wallet);
});

// Shortlink click hone par earning add
app.get("/api/click", (req, res) => {
  wallet.balance += 10; // Har click par 10 coins
  res.json({ message: "Earning added!", balance: wallet.balance });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
