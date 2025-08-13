const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: true, 
    trim: true // extra spaces remove
  },
  content: { 
    type: String, 
    required: true 
  },
  coverImage: { 
    type: String // URL of blog cover image
  },
  author: { 
    type: String, 
    default: "Admin" // optional, in case you want multiple authors
  },
  tags: [String] // optional, for SEO or categorization
}, { 
  timestamps: true // automatically adds createdAt & updatedAt
});

module.exports = mongoose.model("Blog", blogSchema);
