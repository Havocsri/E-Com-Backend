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
    └──favController.js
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
    └── orderRoutes.js
    └── cartRoutes.js
    └── favRoutes.js
├── index.js
├── package.json
└── .env
└── seed.js

Requirements
Node.js
npm
MongoDB Atlas or local MongoDB

## Folders
config/ - connects to MongoDB
models/ - database shapes (User, Product, Order, Cart)
controller/ - the main logic for each feature
routes/ - the URLs the frontend calls
middleware/ - checks login and admin
index.js - starts the server
seed.js - adds sample data


## Setup
1. Install packages:


2. Start the server:
 --npm run dev

3. Add sample products and the admin user (run once):
--npm run seed

## Notes
Login is saved in a cookie named token. It lasts 50 days.
The frontend must send credentials: "include".


                                        Main Routes            

Route	                         What it does	                            Who can use it

/api/auth	                 Register, login, logout	                      Everyone
/api/products	        See, add, edit, delete products	             See: everyone.  Change: admin
/api/cart	                    Cart items	                              Logged-in users
/api/favorites	                Heart button	                          Logged-in users
/api/orders	             Place order, see orders.                         Admin for all orders