const mongoose = require("mongoose");

const ChatSchema = new mongoose.Schema(
  {
    sender: { type: String, required: true },
    message: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Chat", ChatSchema);
