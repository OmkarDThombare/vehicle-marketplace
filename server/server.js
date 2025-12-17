// server.js
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import morgan from "morgan";
import connectDB from "./config/db.js";

import wishlistRoutes from "./routes/wishlistRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

// Routes
import authRoutes from "./routes/authRoutes.js";
import vehicleRoutes from "./routes/vehicleRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

import http from "http";
import { Server } from "socket.io";

dotenv.config();

const app = express();

// Create HTTP server (required for Socket.io)
const server = http.createServer(app);

// Initialize Socket.io
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true,
  },
});

// Store online users (userId → socketId)
let onlineUsers = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // When user logs in → register their ID
  socket.on("join", (userId) => {
    if (userId) {
      onlineUsers[userId] = socket.id;
      console.log("User Joined:", userId);
    }
  });

  // Real-time message transfer
  socket.on("sendMessage", ({ receiverId, message }) => {
    const receiverSocket = onlineUsers[receiverId];
    if (receiverSocket) {
      io.to(receiverSocket).emit("receiveMessage", message);
    }
  });

  // Remove user from list on disconnect
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    Object.keys(onlineUsers).forEach((key) => {
      if (onlineUsers[key] === socket.id) {
        delete onlineUsers[key];
      }
    });
  });

  // Optional: allow client to emit "logout" to remove their socket
  socket.on("logout", (userId) => {
    if (userId && onlineUsers[userId]) {
      delete onlineUsers[userId];
    }
  });
});

// Make io available to routes/controllers if needed
app.set("io", io);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ------------ Middlewares ------------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(helmet());
app.use(morgan("dev"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// ---------- DB Connection ----------
connectDB();

// ---------- Routes ----------
app.use("/api/auth", authRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/wishlist", wishlistRoutes);

app.get("/", (req, res) => {
  res.send("Vehicle Marketplace API is running...");
});

// ---------- Server Listen ----------
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
