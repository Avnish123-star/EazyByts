const express = require("express");
const router = express.Router();
const {
  getBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
} = require("../controllers/blogController");
const auth = require("../middleware/authMiddleware");
const {
  validateBlogCreate,
  validateBlogUpdate,
} = require("../validators/blog.validators");

router.get("/", getBlogs);
router.post("/", auth, validateBlogCreate, createBlog);
router.put("/:id", auth, validateBlogUpdate, updateBlog);
router.delete("/:id", auth, deleteBlog);

module.exports = router;
