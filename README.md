# Naksh Jewels - E-Commerce Module

This is a mini e-commerce application built with React (frontend) and Node.js/Express (backend) as part of the internship assessment.

## Features

### Frontend (React)
- Product listing page with static data from API
- Product cards with image, name, price, and "Add to Cart" button
- Shopping cart with quantity update and remove item functionality
- State management using React hooks (useState)
- Responsive design (basic)
- Functional components only (no class components)
- No UI libraries (Bootstrap, MUI, Ant, etc.)

### Backend (Node.js + Express)
- GET /products API - Returns list of products
- POST /cart API - Adds items to cart
- Validation middleware for cart data
- Proper error handling
- Environment variables using .env file
- In-memory data storage

### Docker
- Dockerfile for frontend
- Dockerfile for backend
- docker-compose.yml for running both services

## Project Structure

```
naksh-jewels-assignment/
├── Backend/
│   ├── src/
│   │   ├── data/
│   │   │   └── products.js
│   │   ├── middleware/
│   │   │   └── validateCart.js
│   │   ├── routes/
│   │   │   ├── cart.routes.js
│   │   │   └── product.routes.js
│   │   ├── app.js
│   │   └── server.js
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductList.js
│   │   │   ├── ProductCard.js
│   │   │   └── Cart.js
│   │   ├── App.js
│   │   └── index.js
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── .env
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- Docker and Docker Compose
- Git

### Option 1: Run with Docker (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd naksh-jewels-assignment
```

2. Run with Docker Compose:
```bash
docker-compose up
```

3. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Option 2: Run Locally

1. Clone the repository:
```bash
git clone <repository-url>
cd naksh-jewels-assignment
```

2. Install and run backend:
```bash
cd Backend
npm install
npm start
```

3. Install and run frontend (in a new terminal):
```bash
cd frontend
npm install
npm start
```

4. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## API Endpoints

### GET /products
Returns list of all products.

**Response:**
```json
[
  {
    "id": "1",
    "name": "Gold Ring",
    "price": 25000,
    "image": "https://via.placeholder.com/200"
  }
]
```

### POST /cart
Adds a product to the cart.

**Request Body:**
```json
{
  "productId": "1",
  "quantity": 1
}
```

**Response:**
```json
{
  "message": "Added to cart",
  "cart": [
    {
      "productId": "1",
      "quantity": 1
    }
  ]
}
```

## Technologies Used

### Frontend
- React 19
- Functional Components
- React Hooks (useState, useEffect)
- Fetch API for HTTP requests

### Backend
- Node.js
- Express.js
- CORS middleware
- dotenv for environment variables

### DevOps
- Docker
- Docker Compose

## Development Notes

- No UI libraries used (as per requirements)
- Clean folder structure maintained
- Functional components only
- Basic responsive design implemented
- Validation middleware for cart operations
- Proper error handling throughout

## Author

Developed as part of Naksh Jewels ReactJS & Node.js Internship Assessment
