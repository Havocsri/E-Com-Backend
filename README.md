# E-Commerce Backend

This is the backend server for the E-Commerce Web project. It is built with Node.js, Express, MongoDB, and JWT authentication.

## Features

- Express server
- MongoDB database connection
- CORS support
- User registration
- User login
- Password hashing
- JWT authentication
- Product routes
- cart routes 

## Project Structure

```text
Backend/
├── config/
│   └── db.js
├── controller/
│   └── authController.js
    └──orderController.js
    └──productController.js
    └──cartController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── Order.js
│   ├── Product.js
│   └── User.js
    └── cart.js
├── routes/
│   ├── authRoutes.js
│   └── productRoutes.js
    └── orderController.js
├── index.js
├── package.json
└── .env

Requirements
Node.js
npm
MongoDB Atlas or local MongoDB
