const express = require("express");
const { createContact } = require("../controllers/contactController");
const router = express.Router();

router.post("/", createContact); // Public - Save to DB & send email

module.exports = router;
