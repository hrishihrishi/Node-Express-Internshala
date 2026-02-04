# Node & Express Project - Internshala Training

This project is part of my **Internshala Module 8 (Node & Express)** training. It is a backend application that implements a RESTful API for managing user data with full CRUD (Create, Read, Update, Delete) functionality.

## 🚀 Important: Getting Started

Before running the application, you **must navigate** into the project directory.

Open your terminal and run:
```bash
cd Node-Express-Internshala/
```

## 🛠️ Installation & Setup

Once you are inside the `Node-Express-Internshala/` directory, follow these steps:

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start the Server:**
   The server uses `nodemon` for automatic restarts.
   ```bash
   npm start
   ```

3. **Access the API:**
   The server will be running at: `http://localhost:3000`

## 📡 API Endpoints

You can test these endpoints using tools like Postman or Thunder Client:

| Method | Endpoint      | Description                     |
| :----- | :------------ | :------------------------------ |
| GET    | `/`           | Connection check                |
| GET    | `/users`      | Fetch all users                 |
| GET    | `/users/:id`  | Fetch a specific user by ID     |
| POST   | `/user`       | Add a new user (with validation)|
| PUT    | `/user/:id`   | Update an existing user         |
| DELETE | `/user/:id`   | Delete a user                   |

## 🧰 Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Development Tool:** Nodemon (for hot-reloading)

---
*Created by Hrishikesh H as part of the Internshala Web Development Program.*
