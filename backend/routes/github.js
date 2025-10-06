const express = require("express");
const router = express.Router();
const githubService = require("../services/githubService");

// Get user info by username
router.get("/user/:username", async (req, res) => {
  try {
    const { username } = req.params;
    const user = await githubService.getUserInfo(username);
    res.json(user);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.message,
    });
  }
});

// Get repository contributors
router.get("/repo/:owner/:repo/contributors", async (req, res) => {
  try {
    const { owner, repo } = req.params;
    const contributors = await githubService.getRepoContributors(owner, repo);
    res.json(contributors);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.message,
    });
  }
});

// Search users
router.get("/search/users", async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ error: 'Query parameter "q" is required' });
    }
    const users = await githubService.searchUsers(q);
    res.json(users);
  } catch (error) {
    res.status(error.response?.status || 500).json({
      error: error.message,
    });
  }
});

module.exports = router;
