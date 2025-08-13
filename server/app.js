// // server/app.js
// const express = require('express');
// const dotenv = require('dotenv');
// const cors = require('cors');
// const helmet = require('helmet');
// const rateLimit = require('express-rate-limit');
// const path = require('path');
// const connectDB = require('./config/db');

// dotenv.config();
// connectDB();

// const app = express();

// // Security headers
// app.use(helmet());

// // JSON parser
// app.use(express.json());

// // Static uploads (before routes so files serve ho jayein)
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // CORS: allow both 3000 and 5173 in dev
// const allowedOrigins = [
//   "http://localhost:3000",
//   "http://localhost:5173",
// ];
// app.use(
//   cors({
//     origin: function (origin, callback) {
//       if (!origin) return callback(null, true); // mobile apps/postman
//       if (allowedOrigins.includes(origin)) return callback(null, true);
//       return callback(new Error("Not allowed by CORS"), false);
//     },
//     methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//   })
// );

// // Rate limit auth endpoints
// app.use(
//   "/api/auth",
//   rateLimit({
//     windowMs: 15 * 60 * 1000,
//     max: 100,
//     standardHeaders: true,
//     legacyHeaders: false,
//   })
// );

// // Routes
// app.use("/api/profile", require("./routes/profileRoutes"));
// app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/projects', require('./routes/projectRoutes'));
// app.use('/api/blogs', require('./routes/blogRoutes'));
// app.use('/api/contact', require('./routes/contactRoutes'));

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));



// server/app.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const connectDB = require('./config/db');
const nodemailer = require('nodemailer'); // 🔹 added for email

dotenv.config();
connectDB();

const app = express();

// Security headers
app.use(helmet());

// JSON parser
app.use(express.json());

// Static uploads (before routes so files serve ho jayein)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// CORS: allow both 3000 and 5173 in dev
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:5173",
];
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true); // mobile apps/postman
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error("Not allowed by CORS"), false);
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Rate limit auth endpoints
app.use(
  "/api/auth",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

// Routes
app.use("/api/profile", require("./routes/profileRoutes"));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/blogs', require('./routes/blogRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));

// 🔹 NEW: Contact form email route
app.post("/api/contact-email", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please fill all fields" });
  }

  try {
    // Create transporter (use your own email service credentials)
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER, // 🔹 from .env
        pass: process.env.MAIL_PASS  // 🔹 from .env (App Password)
      },
    });

    // Email content
    let mailOptions = {
      from: email,
      to: process.env.MAIL_TO || process.env.MAIL_USER, // who will receive
      subject: `Contact Inquiry from ${name}`,
      html: `
        <h3>New Contact Form Inquiry</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ error: "Failed to send email. Please try again later." });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
