const express = require("express");
const Comment = require("../models/Comment");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Add comment
router.post("/:articleId", auth, async (req, res) => {
  try {
    const comment = new Comment({
      text: req.body.text,
      article: req.params.articleId,
      author: req.user
    });
    await comment.save();
    res.json(comment);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get comments for an article
router.get("/:articleId", async (req, res) => {
  try {
    const comments = await Comment.find({ article: req.params.articleId })
      .populate("author", "username");
    res.json(comments);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
