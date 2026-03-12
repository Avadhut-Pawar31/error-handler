
const express = require("express");
const router = express.Router();

let posts = [];

// Create post (Validation Error)
router.post("/", (req, res, next) => {
  const { title } = req.body;

  if (!title) {
    const error = new Error("Title is required");
    error.status = 400;
    return next(error);
  }

  const post = { id: Date.now(), title };
  posts.push(post);

  res.json({
    success: true,
    data: post
  });
});

// Delete post (Authorization Error)
router.delete("/:id", (req, res, next) => {

  const isAuthorized = false;

  if (!isAuthorized) {
    const error = new Error("You don't have permission to delete this post");
    error.status = 403;
    return next(error);
  }

  res.json({ success: true });
});

module.exports = router;
