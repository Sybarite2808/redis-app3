const nodemailer = require('nodemailer');
require('dotenv').config();
const logger = require('./logger');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

async function sendReportEmail({ to, pdfBuffer, userId, timestamp }) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject: `Bulk Book Insertion Report for ${userId}`,
    text: `Please find attached the report for your recent bulk book insertion (processed at ${timestamp}).`,
    attachments: [
      {
        filename: `BulkReport-${userId}-${timestamp}.pdf`,
        content: pdfBuffer
      }
    ]
  };
  try {
    await transporter.sendMail(mailOptions);
    logger.info(`Email sent to ${to} for user ${userId}`);
    return true;
  } catch (err) {
    logger.error(`Failed to send email to ${to} for user ${userId}: ${err.message}`);
    return false;
  }
}

module.exports = sendReportEmail;
