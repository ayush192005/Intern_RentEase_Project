# RentEase – Furniture & Appliance Rental Platform

RentEase is a full-stack MERN application built to address the high costs and relocation challenges faced by students and working professionals. Instead of purchasing expensive furniture and appliances, users can rent items on flexible 3, 6, or 12-month tenure plans.

---

## 🚀 Key Features

### User / Tenant Features
- **Authentication**: JWT-based secure Sign up & Log in with password hashing (bcryptjs).
- **Product Catalog**: Browse items with real-time filtering by category (**Furniture** vs. **Appliances**) and search.
- **Rental Tenure Selection**: Choose flexible tenure plans (3, 6, or 12 months).
- **Transparent Pricing**: View monthly rent and security deposits up front.
- **Active Subscriptions**: Dashboard to view and manage active rented products.

### Owner / Vendor Features
- **Product Inventory Management**: List new furniture or appliances with monthly pricing, security deposits, and images.
- **Automated Availability**: Products update status upon rental booking.

---

## 🛠️ Tech Stack

- **Frontend**: React.js (Vite), Axios, Custom Modular CSS/Inline Styling.
- **Backend**: Node.js, Express.js, REST APIs.
- **Database**: MongoDB with Mongoose ORM.
- **Security**: JSON Web Tokens (JWT), Bcrypt password hashing, CORS.

---

## 📂 Folder Structure

```text
rentease/
├── backend/
│   ├── src/
│   │   ├── config/          # Database connection (MongoDB)
│   │   ├── controllers/     # Auth, Property, and Booking logic
│   │   ├── models/          # User, Property, and Booking schemas
│   │   ├── routes/          # API endpoints
│   │   └── app.js           # Express configuration
│   ├── server.js            # Server entry point
│   └── .env                 # Secret keys & environment variables
└── frontend/
    ├── src/
    │   ├── components/      # Navbar, Cards, Forms, Modals
    │   ├── pages/           # Home & Catalog Views
    │   └── App.jsx          # Main application logic
    └── package.json