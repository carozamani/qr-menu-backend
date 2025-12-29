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


// ویرایش آیتم منو
app.put("/menu/:id", (req, res) => {
  const { id } = req.params;
  const { title, price } = req.body;

  const item = menu.find((m) => m.id === parseInt(id));
  if (!item) {
    return res.status(404).json({ message: "Menu item not found" });
  }

  // بروزرسانی مقادیر
  if (title) item.title = title;
  if (price) item.price = price;

  res.json(item);
});


// حذف آیتم منو
app.delete("/menu/:id", (req, res) => {
  const { id } = req.params;

  const index = menu.findIndex((m) => m.id === parseInt(id));
  if (index === -1) {
    return res.status(404).json({ message: "Menu item not found" });
  }

  const deletedItem = menu.splice(index, 1);
  res.json(deletedItem[0]);
});
