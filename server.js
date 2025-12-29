const express = require("express");

const app = express();
const PORT = 3000;

// Middleware برای JSON
app.use(express.json());

// دیتای منو (موقت)
let menu = [
  { id: 1, title: "Pizza", price: 250000 },
  { id: 2, title: "Burger", price: 180000 },
];

// مسیر ریشه برای تست سرور
app.get("/", (req, res) => {
  res.send("QR Menu Backend is running 🚀");
});

// گرفتن کل منو
app.get("/menu", (req, res) => {
  res.json(menu);
});

// اضافه کردن آیتم جدید به منو
app.post("/menu", (req, res) => {
  const { title, price } = req.body;

  // اعتبارسنجی ساده
  if (!title || !price) {
    return res.status(400).json({
      message: "title and price are required",
    });
  }

  const newItem = {
    id: menu.length + 1,
    title,
    price,
  };

  menu.push(newItem);

  res.status(201).json(newItem);
});

// روشن کردن سرور
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
