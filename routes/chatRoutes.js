const express = require("express");
const auth = require("../middleware/auth");
const {
  createChat,
  getChats,
  updateChat,
  deleteChat
} = require("../controllers/chatController");

const router = express.Router();

router.post("/", auth, createChat);
router.get("/", auth, getChats);
router.put("/:id", auth, updateChat);
router.delete("/:id", auth, deleteChat);

module.exports = router;
