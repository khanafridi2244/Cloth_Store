# Brother Fabrics — Full-Stack Textile E-Commerce Platform

A modern, full-stack MERN e-commerce platform for **Brother Fabrics**, a Pakistani textile house offering unstitched fabrics **by the meter in Pakistani Rupees (PKR)**. Customers can explore 10 fabric categories, compare weaves and colors, calculate exact meterage totals, place Cash on Delivery or Bank Transfer orders, and track parcels, while the store owner manages inventory, orders, customers, and storefront content through a comprehensive Admin Dashboard.

---

## Screenshots

### Home Page — Atelier Hero & Loom Ribbon
![Brother Fabrics Home Page](docs/screenshots/home.png)

### Our Craft — Heritage & Quality Standards
![Brother Fabrics About Page](docs/screenshots/about.png)

### Contact & Karachi Showroom
![Brother Fabrics Contact Page](docs/screenshots/contact.png)

### Order Tracking
![Brother Fabrics Order Tracking](docs/screenshots/track-order.png)

### Admin Portal Login
![Brother Fabrics Admin Login](docs/screenshots/admin-login.png)

---

## Key Features

### Customer Storefront
- **Light-Theme Atelier Design**: Ivory (`#FBF9F5`), cream (`#F6F1E7`), warm beige (`#F2ECE1`), soft brown (`#382920`), and antique gold (`#B58938`) with `Cormorant Garamond` and `Plus Jakarta Sans` typography.
- **10 Complete Fabric Categories & Subcategories**:
  - **Cotton**: Premium Cotton, Egyptian Cotton, Poplin, Cambric, Printed Cotton, Plain Cotton
  - **Lawn**: Printed Lawn, Embroidered Lawn, Digital Printed Lawn, Premium Lawn
  - **Silk**: Pure Silk, Raw Silk, Korean Silk, Banarsi Silk, Chiffon Silk, Organza Silk
  - **Chiffon**: Plain, Printed, Embroidered Chiffon
  - **Khaddar**: Cotton Khaddar, Linen Khaddar, Winter Khaddar
  - **Linen**: Pure Linen, Cotton Linen, Printed Linen
  - **Velvet**: Plain Velvet, Embroidered Velvet
  - **Organza**: Plain, Embroidered, Premium Organza
  - **Georgette**: Plain, Printed, Embroidered Georgette
  - **Other Fabrics**: Jacquard, Denim, Polyester, Marina, Wool, Net, Wash & Wear
- **Dynamic Homepage Merchandising**:
  - **Featured Fabrics**: Handpicked by the admin.
  - **Best Sellers**: Automatically ranked from actual order sales data.
  - **New Arrivals**: Automatically sorted by product creation date.
- **Per-Meter Shopping Experience**:
  - Interactive color swatch previews on product cards and detail pages.
  - Live meterage selector (`1m`, `2.5m`, `3m`, `4m`, `5m`, `7m`, or custom `0.5m` increments) with instant PKR price calculation.
  - Shopping Cart, Wishlist, Cash on Delivery (COD) & Bank Transfer checkout, and live Order Tracking (`/track-order`).
- **Customer Accounts**: Registration, JWT login, password reset, saved delivery addresses, order history, and wishlist management.

### Admin Dashboard
- **Business Overview & Analytics**: Total revenue, orders, customers, active products, low-stock alerts (`<= 25m`), recent orders, and Recharts monthly revenue & category charts.
- **Product & Inventory Management**: Add/edit/delete fabrics, multi-image Cloudinary uploads, per-meter PKR pricing & discounts, color variants, stock meters, and one-click **Featured** toggle.
- **Category & Subcategory Management**: Create, edit, and delete fabric categories and subcategories.
- **Order & Customer Management**: Update order statuses (`Pending`, `Processing`, `Shipped`, `Delivered`, `Cancelled`, `Returned`) with automatic stock restoration, inspect customer order history, and manage account status.
- **Storefront & Marketing**: Manage homepage hero banners, promotional offers, customer reviews, newsletter subscribers, and contact inquiries.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4 |
| Icons & Charts | Lucide React, Recharts |
| Backend | Node.js, Express 5 (ES Modules) |
| Database | MongoDB Atlas + Mongoose |
| Authentication | JWT + bcryptjs |
| Media Storage | Cloudinary + Multer |

---

## Project Structure

```text
Cloth Store/
├── backend/
│   ├── config/
│   │   ├── cloudinary.config.js
│   │   └── db.js
│   ├── controllers/
│   │   ├── admin.controller.js
│   │   ├── auth.controller.js
│   │   ├── category.controller.js
│   │   ├── order.controller.js
│   │   ├── product.controller.js
│   │   └── site.controller.js
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   └── upload.middleware.js
│   ├── models/
│   │   ├── Admin.model.js
│   │   ├── Category.model.js
│   │   ├── ContactMessage.model.js
│   │   ├── Newsletter.model.js
│   │   ├── Order.model.js
│   │   ├── Product.model.js
│   │   ├── Review.model.js
│   │   ├── SiteSettings.model.js
│   │   └── User.model.js
│   ├── routes/
│   │   ├── admin.routes.js
│   │   ├── auth.routes.js
│   │   ├── category.routes.js
│   │   ├── order.routes.js
│   │   ├── product.routes.js
│   │   └── site.routes.js
│   ├── scripts/
│   │   └── seedStore.js
│   └── server.js
├── docs/
│   └── screenshots/
└── frontend/
    ├── public/images/fabrics/
    └── src/
        ├── api/client.ts
        ├── components/
        ├── context/
        ├── pages/
        ├── types/index.ts
        ├── utils/format.ts
        ├── App.tsx
        └── index.css
```

---

## Getting Started

### 1. Backend Setup
```bash
cd backend
cp .env.sample .env
# Add MONGO_URI, JWT_SECRET, CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
npm install
npm run seed   # Populates 10 fabric categories, 15 fabrics, sample customer, orders & settings
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

- **Storefront**: `http://localhost:5173`
- **Admin Portal**: `http://localhost:5173/admin/login` (`owner@brothersclothes.com` / `changeme123`)
- **Sample Customer**: `ayesha@brotherfabrics.pk` / `password123`
