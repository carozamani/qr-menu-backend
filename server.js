const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

// ✅ استفاده از پورت Railway یا 3000 لوکال
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// مسیر فایل JSON برای ذخیره داده‌ها
const DATA_FILE = "menu.json";

// بارگذاری منو از فایل
let menu = [];
if (fs.existsSync(DATA_FILE)) {
  try {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    menu = JSON.parse(data);
  } catch (err) {
    console.error("Error reading JSON file:", err);
    menu = [];
  }
} else {
  // اگر فایل موجود نبود، یک منوی پیش‌فرض بساز
  menu = [
    { id: 1, title: "Pizza", price: 250000 },
    { id: 2, title: "Burger", price: 180000 },
  ];
  fs.writeFileSync(DATA_FILE, JSON.stringify(menu, null, 2));
}

// تابع ذخیره در فایل
const saveMenu = () => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(menu, null, 2));
  } catch (err) {
    console.error("Error saving JSON file:", err);
  }
};

// مسیر ریشه
app.get("/", (req, res) => {
  res.send("QR Menu Backend is running 🚀");
});

// گرفتن کل منو
app.get("/menu", (req, res) => {
  res.json(menu);
});

// اضافه کردن آیتم جدید
app.post("/menu", (req, res) => {
  const { title, price } = req.body;
  if (!title || !price) {
    return res.status(400).json({ message: "title and price are required" });
  }
  const newItem = { id: menu.length ? menu[menu.length - 1].id + 1 : 1, title, price };
  menu.push(newItem);
  saveMenu();
  res.status(201).json(newItem);
});

// ویرایش آیتم
app.put("/menu/:id", (req, res) => {
  const { id } = req.params;
  const { title, price } = req.body;
  const item = menu.find((m) => m.id === parseInt(id));
  if (!item) return res.status(404).json({ message: "Menu item not found" });

  if (title) item.title = title;
  if (price) item.price = price;
  saveMenu();
  res.json(item);
});

// حذف آیتم
app.delete("/menu/:id", (req, res) => {
  const { id } = req.params;
  const index = menu.findIndex((m) => m.id === parseInt(id));
  if (index === -1) return res.status(404).json({ message: "Menu item not found" });

  const deletedItem = menu.splice(index, 1);
  saveMenu();
  res.json(deletedItem[0]);
});

// روشن کردن سرور
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
