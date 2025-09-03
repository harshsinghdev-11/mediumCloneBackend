const express = require("express");
const Article = require("../models/Article");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Create article
router.post("/", auth, async (req, res) => {
  try {
    const article = new Article({ ...req.body, author: req.user });
    await article.save();
    res.json(article);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get all articles
router.get("/", async (req, res) => {
  try {
    const articles = await Article.find().populate("author", "username");
    res.json(articles);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get single article
router.get("/:id", async (req, res) => {
  try {
    const article = await Article.findById(req.params.id).populate("author", "username");
    res.json(article);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;
