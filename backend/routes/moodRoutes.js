const express = require("express");
const Mood = require("../models/Mood");

const router = express.Router();

router.post("/add", async (req, res) => {
  try {
    const { userId, mood, note, playlistId } = req.body;

    if (!userId || !mood) {
      return res.status(400).json({ error: "userId and mood are required" });
    }

    const newMood = new Mood({ userId, mood, note, playlistId });
    await newMood.save();

    res.status(201).json({ success: true, data: newMood });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

router.get("/:userId", async (req, res) => {
  try {
    const moods = await Mood.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json({ success: true, data: moods });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
