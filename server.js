const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// دیتای منو (موقتی)
const menu = [
  { id: 1, title: "Pizza", price: 250000 },
  { id: 2, title: "Burger", price: 180000 },
];

// API گرفتن منو
app.get("/", (req, res) => {
  res.send("QR Menu Backend is running 🚀");
});


// روشن کردن سرور
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
