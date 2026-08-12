# Brothers Clothes — Catalog Website

A full-stack catalog website for **Brothers Clothes**, a premium unstitched fabric store located at Zangali Nehar, Kohat Road, Peshawar. Customers can browse the store's full fabric collection from home, explore color variants, and contact the store directly via WhatsApp. The store owner manages all products through a secure admin dashboard.

> **No cart, no checkout, no online payment** — this is a catalog site. Customers browse online and buy in-store or via WhatsApp.

---

## Screenshots

### Home Page — Hero Banner
<img width="1871" height="717" alt="1" src="https://github.com/user-attachments/assets/ffd692af-7044-4d60-931b-ac01db6a7ce7" />


### New Arrivals
![New Arrivals](screenshot-new-arrivals.jpg)

### Men Collection
![Men Collection](screenshot-men.jpg)

### Women Collection
![Women Collection](screenshot-women.jpg)

### Product Colors Page
![Product Colors](screenshot-colors.jpg)

### Product Detail Page
![Product Detail](screenshot-detail.jpg)

### Brands We Carry
![Brands We Carry](screenshot-brands.jpg)

### About Us
![About Us](screenshot-about.jpg)

### Contact Page
![Contact Page](screenshot-contact.jpg)

### Footer
![Footer](screenshot-footer.jpg)

---

## Features

### Public (Customers)
- Browse all products in a clean grid layout
- Filter by category: **Men**, **Women**, **Kids**
- View **New Arrivals** on the home page
- Click a product to see all available **color variants**
- Click a color to see the **full detail page** (image, price, description, sizes)
- **WhatsApp button** on every product detail page for direct inquiry
- **Contact page** with store address, phone, and embedded Google Map
- **Dark/Light mode** toggle in the navbar
- **Brands We Carry** section showcasing stocked brands
- **About Us** section with store description

### Admin (Store Owner)
- Secure login with email and password (JWT protected)
- **Add products** with multiple color variants (each color has its own image)
- **Edit products** — update details or add/remove colors
- **Delete products**
- **Mark/unmark** products as New Arrivals
- All product images hosted on **Cloudinary** CDN

---

## Tech Stack

| Layer | Technology |
|---|---|
| Database | MongoDB Atlas + Mongoose |
| Backend | Node.js + Express (ES Modules) |
| Authentication | JWT + bcryptjs |
| Image Storage | Cloudinary + Multer |
| Frontend | React (Vite) + Tailwind CSS |
| Routing | React Router v6 |
| HTTP Client | Axios |

---

## Project Structure

```
Cloth Store/
├── backend/
│   ├── config/
│   │   ├── db.js               # MongoDB connection
│   │   └── cloudinary.config.js # Cloudinary setup
│   ├── controllers/
│   │   ├── admin.controller.js
│   │   └── product.controller.js
│   ├── middlewares/
│   │   ├── auth.middleware.js   # JWT verification
│   │   └── upload.middleware.js # Multer + Cloudinary
│   ├── models/
│   │   ├── Admin.model.js
│   │   └── Product.model.js
│   ├── routes/
│   │   ├── admin.routes.js
│   │   └── product.routes.js
│   ├── scripts/
│   │   └── seedAdmin.script.js # One-time admin setup
│   ├── server.js
│   └── .env.sample
└── frontend/
    ├── src/
    │   ├── api/
    │   │   ├── axios.js
    │   │   ├── auth.js
    │   │   └── products.js
    │   ├── assets/
    │   │   └── images/         # Hero images, brand logos
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── ProductCard.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── AboutSection.jsx
    │   │   └── BrandsSection.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── hooks/
    │   │   └── useDarkMode.js
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Catalog.jsx
    │   │   ├── ProductColors.jsx
    │   │   ├── ProductDetail.jsx
    │   │   ├── Contact.jsx
    │   │   ├── AdminLogin.jsx
    │   │   ├── AdminDashboard.jsx
    │   │   ├── AdminAddProduct.jsx
    │   │   └── AdminEditProduct.jsx
    │   ├── App.jsx
    │   └── index.css
    └── .env.sample
```

---

## Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Cloudinary account

### Backend Setup

```bash
cd backend
cp .env.sample .env
```

Fill in your `.env`:
```
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/brothers-clothes
JWT_SECRET=your_secret_key
PORT=5000
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

```bash
npm install
npm run dev
```

Health check: `GET http://localhost:5000/api/health`

### Create Admin Account (one time only)

```bash
node scripts/seedAdmin.script.js
```

### Frontend Setup

```bash
cd frontend
cp .env.sample .env
```

Fill in your `.env`:
```
VITE_API_URL=http://localhost:5000/api
```

```bash
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /api/admin/login | Public | Admin login |
| GET | /api/admin/me | Admin | Get logged-in admin |
| POST | /api/admin/upload | Admin | Upload single image |

### Products
| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | /api/products | Public | List all (supports ?category= and ?newArrival=) |
| GET | /api/products/:id | Public | Get single product |
| POST | /api/products | Admin | Create product |
| PUT | /api/products/:id | Admin | Update product |
| DELETE | /api/products/:id | Admin | Delete product |

---

## Pages & Routes

| Route | Page | Access |
|---|---|---|
| / | Home (hero + new arrivals) | Public |
| /catalog | All products with filters | Public |
| /colors/:id | Color variants for a product | Public |
| /product/:id/color/:colorIndex | Product detail | Public |
| /contact | Store location + WhatsApp | Public |
| /admin/login | Admin login | Public |
| /admin/dashboard | Manage products | Admin |
| /admin/add | Add new product | Admin |
| /admin/edit/:id | Edit product | Admin |

---

## Store Information

**Brothers Clothes**
Zangali Nehar, Kohat Road, Peshawar
WhatsApp: +92 312 0077482

---

## Future Plans

- WhatsApp Business API integration
- Simple order form (no online payment)
- Customer wishlist (local storage)
- Basic traffic analytics for admin
- Deploy on Vercel (frontend) + Render (backend)
