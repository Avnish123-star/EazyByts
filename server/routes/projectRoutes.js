// server/routes/projectRoutes.js
const express = require("express");
const router = express.Router();
const {
  getProjects, createProject, updateProject, deleteProject
} = require("../controllers/projectController");
const auth = require("../middleware/authMiddleware");
const { validateProjectCreate, validateProjectUpdate } = require("../validators/project.validators");

router.get("/", getProjects);
router.post("/", auth, validateProjectCreate, createProject);
router.put("/:id", auth, validateProjectUpdate, updateProject);
router.delete("/:id", auth, deleteProject);

module.exports = router;
