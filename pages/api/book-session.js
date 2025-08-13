import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // Ensure the request method is POST.
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, email, message } = req.body;

  // Basic server-side validation.
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Missing required fields' });
  }
  
  // Set up your email transporter using a service like Gmail, SendGrid, etc.
  // The host and auth details should be stored as environment variables.
  // This is crucial for security.
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: process.env.EMAIL_PORT == 465, // Use 'true' for port 465 (SSL), 'false' for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER, // Your sender email, must be the same as EMAIL_USER
    to: 'faithmueni6@gmail.com', // The recipient email address for the booking
    subject: `New Booking Request from ${name}`,
    html: `
      <h2>New Booking Request</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong> ${message}</p>
    `,
  };

  try {
    // Attempt to send the email
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully via Nodemailer.');
    return res.status(200).json({ message: 'Email sent successfully!' });
  } catch (error) {
    console.error('Email sending error:', error);
    return res.status(500).json({ message: 'Error sending email' });
  }
}
