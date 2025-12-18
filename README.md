# 🚗 Vehicle Marketplace (MERN Stack)

A full-stack **Vehicle Marketplace Web Application** built using the **MERN stack** where users can list vehicles, browse available vehicles, wishlist items, and communicate in **real-time chat** between buyers and sellers.

This project focuses on **real-world application architecture**, secure authentication, and clean UI with scalable backend APIs.

---

## ✨ Features

### 👤 User Features

* User authentication (JWT based)
* Add, update, and delete vehicle listings
* Browse and search vehicles
* Wishlist vehicles
* **Real-time chat between buyer & seller**
* Chat history with last message preview

### 🛠 Admin Features

* Manage users
* Manage vehicle listings
* Admin-protected routes

### 💬 Chat System

* One-to-one real-time chat using **Socket.IO**
* Buyer can initiate chat from vehicle details
* Seller can view and reply to chats
* Chat persists with message history

---

## 🧑‍💻 Tech Stack

### Frontend

* React (Vite)
* Tailwind CSS
* React Router
* Axios
* Zustand (State Management)
* Socket.IO Client

### Backend

* Node.js
* Express.js
* MongoDB + Mongoose
* JWT Authentication
* Socket.IO
* Cloudinary (Image Uploads)

---

## ⚙️ Environment Variables

Create a `.env` file inside the **server** folder.

### Example `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

> ⚠️ **Never commit `.env` files to GitHub**

---

## 🚀 How to Run the Project Locally

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/vehicle-marketplace.git
cd vehicle-marketplace
```

### 2️⃣ Backend Setup

```bash
cd server
npm install
npm run dev
```

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 4️⃣ Open in Browser

```
http://localhost:5173
```

---

## 🔐 Authentication Flow

* JWT stored securely on client
* Protected routes for users & admin
* Middleware-based authorization

---

## 🎯 Future Enhancements

* Vehicle filters & sorting
* Typing indicators in chat
* Read receipts
* Dark / Light mode toggle
* Push notifications
  
---

## 🧠 Learning Outcomes

* Real-time communication using Socket.IO
* Secure REST API development
* Scalable MERN architecture
* Clean UI/UX practices
* Role-based access control

---

## 🤝 Author

**Omkar Thombare**
MERN Stack Developer

---

⭐ If you like this project, don’t forget to **star the repository**!
