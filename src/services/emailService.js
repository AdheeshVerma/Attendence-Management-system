const nodemailer = require('nodemailer');

class EmailService {
  constructor() {
    this.transporter = null;
    this.initTransport();
  }

  initTransport() {
    const host = process.env.EMAIL_HOST;
    const port = parseInt(process.env.EMAIL_PORT, 10) || 587;
    const secure = process.env.EMAIL_SECURE === 'true'; // true for 465, false for other ports
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;

    if (!host || !user || !pass) {
      console.warn('Email service is not fully configured. Emails will not be sent.');
      return;
    }

    this.transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });
  }

  async sendMail({ to, subject, text, html }) {
    if (!this.transporter) {
      throw new Error('Email transporter is not configured');
    }
    const from = process.env.EMAIL_FROM || this.transporter.options.auth.user;
    const mailOptions = {
      from,
      to,
      subject,
      text,
      html,
    };
    try {
      const info = await this.transporter.sendMail(mailOptions);
      console.info(`Email sent: ${info.messageId}`);
      return info;
    } catch (err) {
      console.error('Failed to send email:', err);
      throw err;
    }
  }
}

module.exports = new EmailService();
