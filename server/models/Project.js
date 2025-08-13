const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },  // validation strong
  description: String,
  image: String,
  github: String,       // source code link
  live: String,         // live demo link
  techStack: [String]   // technologies used
}, { timestamps: true }); // auto createdAt + updatedAt

module.exports = mongoose.model("Project", projectSchema);
