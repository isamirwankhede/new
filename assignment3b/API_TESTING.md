# Assignment 3(b) - CRUD API Testing Guide

## Setup & Run
```bash
npm install
node server.js
```

## API Endpoints - Test in Postman or Browser

### 1. CREATE User (POST)
- URL: POST http://localhost:5000/api/users
- Body (JSON):
{
  "name":     "Rahul Sharma",
  "email":    "rahul@example.com",
  "mobile":   "9876543210",
  "branch":   "Information Technology",
  "password": "pass123"
}

### 2. READ ALL Users (GET)
- URL: GET http://localhost:5000/api/users

### 3. READ ONE User (GET)
- URL: GET http://localhost:5000/api/users/<user_id>

### 4. UPDATE User (PUT)
- URL: PUT http://localhost:5000/api/users/<user_id>
- Body (JSON):
{
  "name": "Rahul S.",
  "mobile": "9999999999"
}

### 5. DELETE User (DELETE)
- URL: DELETE http://localhost:5000/api/users/<user_id>
