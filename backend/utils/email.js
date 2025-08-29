const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransporter({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Email templates
const emailTemplates = {
  bookingConfirmation: (booking, user) => ({
    subject: 'Booking Confirmation - Delightful Patience Hair Studio',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #ec4899, #9333ea); color: white; padding: 30px; text-align: center;">
          <h1 style="margin: 0; font-size: 28px;">Delightful Patience Hair Studio</h1>
          <p style="margin: 10px 0 0 0; font-size: 16px;">Booking Confirmation</p>
        </div>
        
        <div style="padding: 30px; background: #f9f9f9;">
          <h2 style="color: #333; margin-bottom: 20px;">Hello ${user.name},</h2>
          
          <p style="color: #666; line-height: 1.6;">Thank you for booking with us! Your appointment has been confirmed.</p>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ec4899;">
            <h3 style="color: #333; margin-top: 0;">Appointment Details</h3>
            <p><strong>Date:</strong> ${new Date(booking.date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> ${booking.time}</p>
            <p><strong>Service:</strong> ${booking.service?.name}</p>
            <p><strong>Duration:</strong> ${booking.totalDuration} minutes</p>
            <p><strong>Total:</strong> R${booking.totalPrice}</p>
          </div>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #9333ea;">
            <h3 style="color: #333; margin-top: 0;">Salon Information</h3>
            <p><strong>Address:</strong> 76 Main Road, Mowbray 7700, Cape Town</p>
            <p><strong>Phone:</strong> (073) 769 7303</p>
            <p><strong>Email:</strong> info@delightfulpatience.co.za</p>
          </div>
          
          <p style="color: #666; line-height: 1.6;">
            Please arrive 10 minutes before your appointment time. If you need to reschedule or cancel, 
            please contact us at least 24 hours in advance.
          </p>
          
          <p style="color: #666; line-height: 1.6;">
            We look forward to seeing you!
          </p>
          
          <p style="color: #666; line-height: 1.6;">
            Best regards,<br>
            The Delightful Patience Team
          </p>
        </div>
        
        <div style="background: #333; color: white; padding: 20px; text-align: center; font-size: 12px;">
          <p>© 2024 Delightful Patience Hair Studio. All rights reserved.</p>
        </div>
      </div>
    `
  }),

  bookingReminder: (booking, user) => ({
    subject: 'Appointment Reminder - Delightful Patience Hair Studio',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #ec4899, #9333ea); color: white; padding: 30px; text-align: center;">
          <h1 style="margin: 0; font-size: 28px;">Delightful Patience Hair Studio</h1>
          <p style="margin: 10px 0 0 0; font-size: 16px;">Appointment Reminder</p>
        </div>
        
        <div style="padding: 30px; background: #f9f9f9;">
          <h2 style="color: #333; margin-bottom: 20px;">Hello ${user.name},</h2>
          
          <p style="color: #666; line-height: 1.6;">This is a friendly reminder about your upcoming appointment.</p>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ec4899;">
            <h3 style="color: #333; margin-top: 0;">Appointment Details</h3>
            <p><strong>Date:</strong> ${new Date(booking.date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> ${booking.time}</p>
            <p><strong>Service:</strong> ${booking.service?.name}</p>
            <p><strong>Duration:</strong> ${booking.totalDuration} minutes</p>
          </div>
          
          <p style="color: #666; line-height: 1.6;">
            Please arrive 10 minutes before your appointment time. If you need to reschedule or cancel, 
            please contact us immediately.
          </p>
          
          <p style="color: #666; line-height: 1.6;">
            We look forward to seeing you!
          </p>
        </div>
        
        <div style="background: #333; color: white; padding: 20px; text-align: center; font-size: 12px;">
          <p>© 2024 Delightful Patience Hair Studio. All rights reserved.</p>
        </div>
      </div>
    `
  }),

  contactNotification: (contact) => ({
    subject: `New Contact Form Submission - ${contact.subject}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #ec4899, #9333ea); color: white; padding: 30px; text-align: center;">
          <h1 style="margin: 0; font-size: 28px;">Delightful Patience Hair Studio</h1>
          <p style="margin: 10px 0 0 0; font-size: 16px;">New Contact Form Submission</p>
        </div>
        
        <div style="padding: 30px; background: #f9f9f9;">
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Contact Details</h3>
            <p><strong>Name:</strong> ${contact.name}</p>
            <p><strong>Email:</strong> ${contact.email}</p>
            <p><strong>Phone:</strong> ${contact.phone || 'Not provided'}</p>
            <p><strong>Subject:</strong> ${contact.subject}</p>
            <p><strong>Message:</strong></p>
            <div style="background: #f5f5f5; padding: 15px; border-radius: 4px; margin-top: 10px;">
              ${contact.message}
            </div>
          </div>
        </div>
      </div>
    `
  })
};

// Send email function
const sendEmail = async (to, template, data) => {
  try {
    const emailContent = emailTemplates[template](data);
    
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: to,
      subject: emailContent.subject,
      html: emailContent.html
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error: error.message };
  }
};

// Verify email configuration
const verifyEmailConfig = async () => {
  try {
    await transporter.verify();
    console.log('✅ Email configuration verified successfully');
    return true;
  } catch (error) {
    console.error('❌ Email configuration error:', error);
    return false;
  }
};

module.exports = {
  sendEmail,
  verifyEmailConfig,
  emailTemplates
};
