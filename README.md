# 🚘 AvtoIjara — React Practice 1

Avtomobillarni ijaraga berish, kunlik narxni hisoblash, savatda rasmiylashtirish hamda Admin va Klient rollari asosida boshqariladigan React veb-ilovasi.

---

## 🤖 AI'ga yozilgan promptlar (Nima + Qanday + Qayerda)

### 1-Prompt: `/add` sahifasi va ma'lumot qo'shish
- **Nima so'raldi:** `/add` sahifasida yangi mashina qo'shish formasini (`nom`, `kunlik narx`, `yil`, `rasm`, `tavsif`) yaratish, bo'sh maydonlarni tekshirish va `setCars([...cars, yangi])` orqali qo'shib asosiy sahifaga (`navigate('/')`) yo'naltirish.
- **Qanday bajarildi:** `useState` yordamida forma maydonlari boshqarildi, `handleSubmit` ichida `.trim()` orqali bo'sh maydonlar tekshirildi va `react-router-dom` ning `useNavigate` hooki orqali `/` sahifasiga o'tildi.
- **Qayerda qo'llanildi:** `src/pages/AddCarPage.jsx` faylida.

### 2-Prompt: Katalogda asl massivni buzmasdan saralash
- **Nima so'raldi:** Katalogdagi mashinalarni «Arzon → qimmat» va «Qimmat → arzon» tartibida saralash, lekin `cars` asl massivini o'zgartirmaslik.
- **Qanday bajarildi:** Spread operatori yordamida massivdan nusxa olindi (`[...cars].sort(...)`) va `sortOrder` holatiga qarab narxlar o'sish yoki kamayish tartibida saralandi.
- **Qayerda qo'llanildi:** `src/pages/CatalogPage.jsx` faylida.

### 3-Prompt: Admin va Klient kirish tizimi, CRUD va Savat
- **Nima so'raldi:** Kirishda email orqali Admin (`admin@gmail.com`) va oddiy Klientni ajratish, Admin panelda CRUD (Create, Read, Update, Delete), Klient mashina taklif qilganda Adminga ariza tushishi hamda mashina bosilganda kunlik narxni hisoblab Savatda rasmiylashtirish.
- **Qanday bajarildi:** Role-based routing (`AuthPage.jsx`, `AdminPanel.jsx`), ariza tasdiqlash holati (`requests` state) va yon panel savati (`CartDrawer.jsx`) yaratildi.
- **Qayerda qo'llanildi:** `src/App.jsx`, `src/pages/AuthPage.jsx`, `src/pages/AdminPanel.jsx` va `src/components/CartDrawer.jsx` fayllarida.
