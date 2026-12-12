# 🛒 Shop Site | فروشگاه اینترنتی
## 🖥️ Preview

![Shop Site Homepage](./screenshots/home.png)

یک فروشگاه اینترنتی با استفاده از React و Node.js که امکان مشاهده و خرید محصولات، مدیریت کاربران و محصولات و ثبت سفارش را فراهم می‌کند.

## 🚀 Technologies

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt.js

## ✨ Features

### User Features
- ثبت‌نام و ورود کاربران
- احراز هویت با JWT
- مشاهده محصولات
- افزودن محصولات به سبد خرید
- ثبت سفارش
- مشاهده سفارش‌ها و وضعیت آن‌ها

### Admin Features
- افزودن محصولات
- ویرایش محصولات
- حذف محصولات
- مشاهده سفارش‌های کاربران
- تغییر وضعیت سفارش‌ها
- افزودن و حذف مدیران سایت

## 👥 User Roles

- **Visitor:** بازدیدکننده بدون ورود به حساب کاربری
- **User:** کاربر عادی با امکان خرید و ثبت سفارش
- **Admin:** مدیر با دسترسی به مدیریت محصولات، سفارش‌ها و مدیران

## 📁 Project Structure

- `backend/` — کدهای سمت سرور و ارتباط با MongoDB
- `src/` — کامپوننت‌ها و کدهای React
- `public/` — فایل‌های عمومی پروژه
- `css/` — فایل‌های استایل
- `js/` — فایل‌های JavaScript

## ⚙️ Installation

### Frontend

```
npm install
npm start
```

Frontend runs at:

`http://localhost:3000`

### Backend

```
cd backend
npm install
```

برای اتصال بک اند به دیتابیس، فایل `.env` را ایجاد کنید و متغیرهای محیطی موردنیاز را در آن قرار دهید.

## 🔐 Security

اطلاعات محرمانه مانند آدرس دیتابیس و کلید JWT در فایل `.env` نگهداری می‌شوند و نباید در GitHub منتشر شوند.

---

**Developer:** Mahdi Malek Mohammadi