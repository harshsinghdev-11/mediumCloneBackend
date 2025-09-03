const mongoose = require("mongoose");

const CommentSchema = new mongoose.Schema({
  text:    { type: String, required: true },
  article: { type: mongoose.Schema.Types.ObjectId, ref: "Article" },
  author:  { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

module.exports = mongoose.model("Comment", CommentSchema);
