const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: [true, "Message text is required."],
      trim: true,
      minlength: [1, "Message cannot be empty."],
      maxlength: [500, "Message cannot exceed 500 characters."],
    },
  },
  { timestamps: true }
);

messageSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Message", messageSchema);
