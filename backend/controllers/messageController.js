const Message = require("../models/Message");

const MAX_MESSAGES = 100;

async function getMessages(req, res, next) {
  try {
    const messages = await Message.find()
      .sort({ createdAt: -1 })
      .limit(MAX_MESSAGES)
      .lean();

    res.status(200).json({ success: true, count: messages.length, messages });
  } catch (error) {
    next(error);
  }
}

async function createMessage(req, res, next) {
  try {
    const text = typeof req.body.text === "string" ? req.body.text.trim() : "";

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "Please enter a message before sending.",
      });
    }

    if (text.length > 500) {
      return res.status(400).json({
        success: false,
        message: "Message cannot be longer than 500 characters.",
      });
    }

    const message = await Message.create({ text });
    return res.status(201).json({
      success: true,
      message: "Your message was posted.",
      data: message,
    });
  } catch (error) {
    next(error);
  }
}

async function deleteMessage(req, res, next) {
  try {
    if (!/^[\da-f]{24}$/i.test(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid message ID.",
      });
    }

    const message = await Message.findByIdAndDelete(req.params.id);
    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Message deleted.",
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { getMessages, createMessage, deleteMessage };
