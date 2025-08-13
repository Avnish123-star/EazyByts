const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

// Debug: Check env variables when file loads
console.log("📧 Loaded MAIL_USER:", process.env.MAIL_USER || "❌ NOT SET");
console.log("📧 Loaded MAIL_PASS:", process.env.MAIL_PASS ? "✅ SET" : "❌ NOT SET (Blank)");
console.log("📧 Loaded MAIL_TO:", process.env.MAIL_TO || "❌ NOT SET");

exports.createContact = async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: "Please fill all fields" });
  }

  try {
    // Save to DB
    await Contact.create({ name, email, message });

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { 
        user: process.env.MAIL_USER, 
        pass: process.env.MAIL_PASS 
      }
    });

    // Optional: verify SMTP connection
    await transporter.verify();
    console.log("✅ Nodemailer SMTP connection is ready");

    // Send Email
    await transporter.sendMail({
      from: process.env.MAIL_USER,   // sender email
      to: process.env.MAIL_TO || process.env.MAIL_USER,  
      replyTo: email,                
      subject: `Contact Form Message from ${name}`,
      html: `
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b> ${message}</p>
      `
    });

    console.log("✅ Email sent successfully to:", process.env.MAIL_TO || process.env.MAIL_USER);

    res.status(201).json({ success: true, message: "Message sent and saved!" });
  } catch (err) {
    console.error("❌ Contact form error: ", err);
    res.status(500).json({ success: false, error: "Failed to send contact message" });
  }
};
