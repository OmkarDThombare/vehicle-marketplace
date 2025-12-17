import express from "express";
import {
  startChat,
  getMyChats,
  getChatInfo,
  getChatMessages,
  sendMessage,
  createOrGetChat
} from "../controllers/chatController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Start a new chat from vehicle page
router.post("/start/:vehicleId", protect, startChat);

// Get all chats for logged-in user
router.get("/my-chats", protect, getMyChats);

// Get single chat info (NEW - this was missing!)
router.get("/:chatId", protect, getChatInfo);

// Get messages for a specific chat
router.get("/messages/:chatId", protect, getChatMessages);

// Send a message
router.post("/send/:chatId", protect, sendMessage);

// Create or get a chat between two users (no vehicle)
router.post("/create-or-get", protect, createOrGetChat);

export default router;