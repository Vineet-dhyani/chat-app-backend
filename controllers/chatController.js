const Chat = require("../models/Chat");

exports.createChat = async (req, res) => {
  try {
    const { sender, message } = req.body;

    const chat = await Chat.create({
      sender,
      message,
      userId: req.user.id // taken from JWT middleware
    });

    res.status(201).json(chat);
  } catch (err) {
    res.status(500).json({ message: "Cannot create chat message" });
  }
};

exports.getChats = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "", from, to } = req.query;

    const query = { userId: req.user.id };

    if (search) {
      query.message = { $regex: search, $options: "i" };
    }

    if (from && to) {
      const [fy, fm, fd] = from.split('-').map(Number);
      const [ty, tm, td] = to.split('-').map(Number);

      const fromDate = new Date(Date.UTC(fy, fm - 1, fd, 0, 0, 0, 0));
      const toDate   = new Date(Date.UTC(ty, tm - 1, td, 23, 59, 59, 999));

      query.createdAt = { $gte: fromDate, $lte: toDate };
    }

    const chats = await Chat.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Chat.countDocuments(query);

    res.json({
      data: chats,
      currentPage: Number(page),
      totalPages: Math.ceil(total / limit),
      totalMessages: total
    });
  } catch (err) {
    res.status(500).json({ message: "Cannot fetch chats" });
  }
};







exports.updateChat = async (req, res) => {
  try {
    const updated = await Chat.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: "Cannot update chat" });
  }
};

exports.deleteChat = async (req, res) => {
  try {
    await Chat.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Cannot delete chat" });
  }
};
