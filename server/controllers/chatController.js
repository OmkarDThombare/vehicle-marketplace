import Chat from "../models/Chat.js";
import Message from "../models/Message.js";
import Vehicle from "../models/Vehicle.js";

/* -------------------------------------------------------------
   1️⃣ Start Chat From Vehicle Details Page  (Buyer → Seller)
------------------------------------------------------------- */
export const startChat = async (req, res) => {
  try {
    const buyerId = req.user.id;
    const { vehicleId } = req.params;

    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });

    const sellerId = vehicle.user.toString();

    if (buyerId === sellerId)
      return res.status(400).json({ message: "You cannot chat with yourself" });

    let chat = await Chat.findOne({
      participants: { $all: [buyerId, sellerId] },
      vehicle: vehicleId
    })
    .populate("participants", "name email")
    .populate("vehicle", "title images price");

    if (chat) return res.json({ chat });

    chat = await Chat.create({
      participants: [buyerId, sellerId],
      vehicle: vehicleId,
      lastMessage: ""
    });

    // Populate before returning
    chat = await Chat.findById(chat._id)
      .populate("participants", "name email")
      .populate("vehicle", "title images price");

    res.json({ chat });

  } catch (err) {
    console.error("startChat Error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

/* -------------------------------------------------------------
   2️⃣ Get All Chats for Logged-in User
------------------------------------------------------------- */
export const getMyChats = async (req, res) => {
  try {
    const userId = req.user.id;

    const chats = await Chat.find({ participants: userId })
      .populate("participants", "name email")
      .populate("vehicle", "title images price")
      .sort({ updatedAt: -1 });

    res.json({ chats });

  } catch (err) {
    console.error("getMyChats Error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

/* -------------------------------------------------------------
   2.5️⃣ Get Single Chat Info (NEW ENDPOINT)
------------------------------------------------------------- */
export const getChatInfo = async (req, res) => {
  try {
    const { chatId } = req.params;
    const userId = req.user.id;

    const chat = await Chat.findById(chatId)
      .populate("participants", "name email")
      .populate("vehicle", "title images price");

    if (!chat) {
      return res.status(404).json({ message: "Chat not found" });
    }

    // Check if user is part of this chat
    const isParticipant = chat.participants.some(
      p => p._id.toString() === userId
    );

    if (!isParticipant) {
      return res.status(403).json({ message: "You don't have access to this chat" });
    }

    res.json(chat);

  } catch (err) {
    console.error("getChatInfo Error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

/* -------------------------------------------------------------
   3️⃣ Get Chat Messages
------------------------------------------------------------- */
export const getChatMessages = async (req, res) => {
  try {
    const { chatId } = req.params;
    const userId = req.user.id;

    // Verify user is part of the chat
    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res.status(404).json({ message: "Chat not found" });
    }

    const isParticipant = chat.participants.some(
      p => p.toString() === userId
    );

    if (!isParticipant) {
      return res.status(403).json({ message: "You don't have access to this chat" });
    }

    const messages = await Message.find({ chatId }).sort({ createdAt: 1 });

    res.json(messages);

  } catch (err) {
    console.error("getChatMessages Error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

/* -------------------------------------------------------------
   4️⃣ Send Message
------------------------------------------------------------- */
export const sendMessage = async (req, res) => {
  try {
    const { chatId } = req.params;
    const { text } = req.body;
    const userId = req.user.id;

    if (!text || !text.trim()) {
      return res.status(400).json({ message: "Message text is required" });
    }

    // Verify user is part of the chat
    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res.status(404).json({ message: "Chat not found" });
    }

    const isParticipant = chat.participants.some(
      p => p.toString() === userId
    );

    if (!isParticipant) {
      return res.status(403).json({ message: "You don't have access to this chat" });
    }

    const message = await Message.create({
      chatId,
      sender: userId,
      text: text.trim(),
    });

    await Chat.findByIdAndUpdate(chatId, { 
      lastMessage: text.trim(),
      updatedAt: new Date()
    });

    const io = req.app.get("io");
    if (io) {
      io.emit("newMessage", { chatId, message });
    }

    res.json(message);

  } catch (err) {
    console.error("sendMessage Error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

/* -------------------------------------------------------------
   5️⃣ Create or Get Chat Between Two Users (No Vehicle)
------------------------------------------------------------- */
export const createOrGetChat = async (req, res) => {
  try {
    const { ownerId } = req.body;
    const userId = req.user.id;

    if (!ownerId) return res.status(400).json({ message: "OwnerId required" });

    if (ownerId === userId)
      return res.status(400).json({ message: "You cannot chat with yourself" });

    let chat = await Chat.findOne({
      participants: { $all: [userId, ownerId] },
      vehicle: null
    })
    .populate("participants", "name email");

    if (chat) return res.json({ chat });

    chat = await Chat.create({
      participants: [userId, ownerId],
      vehicle: null,
      lastMessage: ""
    });

    // Populate before returning
    chat = await Chat.findById(chat._id)
      .populate("participants", "name email");

    res.json({ chat });

  } catch (error) {
    console.error("createOrGetChat Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};