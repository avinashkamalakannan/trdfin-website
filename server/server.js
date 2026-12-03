const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
const path = require('path');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  requireTLS: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

app.post('/api/contact', async (req, res) => {
  const { name, email, phone, website, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'Name, email, and message are required.' });
  }

  const submittedAt = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  try {
    await transporter.sendMail({
      from: `"TRDFIN Website" <${process.env.SMTP_USER}>`,
      to: process.env.MAIL_TO,
      replyTo: email,
      subject: `New Contact Inquiry from ${name} | TRDFIN`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        </head>
        <body style="margin:0; padding:0; background-color:#f1f5f9; font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color:#1e293b;">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f1f5f9; padding:30px 15px;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px; width:100%; background-color:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 4px 20px rgba(0,59,149,0.08); border:1px solid #e2e8f0;">
                  <tr>
                    <td style="background-color:#002868; padding:10px 30px; font-size:12px; color:#cbd5e1;">
                      <table width="100%" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td align="left">www.trdfin.in</td>
                          <td align="right">${submittedAt} IST</td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td style="background:linear-gradient(135deg, #003B95 0%, #0052CC 100%); background-color:#003B95; padding:28px 30px; text-align:left;">
                      <span style="display:inline-block; background-color:rgba(83,200,237,0.18); color:#53C8ED; font-size:11px; font-weight:700; letter-spacing:1.2px; text-transform:uppercase; padding:5px 12px; border-radius:20px; border:1px solid rgba(83,200,237,0.4);">
                        New Website Lead
                      </span>
                      <h1 style="margin:12px 0 4px 0; font-size:24px; font-weight:700; color:#ffffff; letter-spacing:0.3px;">
                        TRDFIN <span style="color:#53C8ED;">Support Services</span>
                      </h1>
                      <p style="margin:0; font-size:13px; color:#dbeafe;">
                        A new inquiry has been submitted through the Contact Us page.
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <td style="height:4px; background-color:#53C8ED; font-size:0; line-height:0;">&nbsp;</td>
                  </tr>
                  <tr>
                    <td style="padding:30px;">
                      <h2 style="margin:0 0 16px 0; font-size:16px; font-weight:700; color:#003B95; text-transform:uppercase; letter-spacing:0.6px; border-bottom:2px solid #e2e8f0; padding-bottom:8px;">
                        Client Details
                      </h2>
                      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse; margin-bottom:24px;">
                        <tr>
                          <td width="34%" style="padding:11px 14px; background-color:#f8fafc; border:1px solid #e2e8f0; font-size:13px; font-weight:600; color:#475569;">Full Name</td>
                          <td width="66%" style="padding:11px 14px; background-color:#ffffff; border:1px solid #e2e8f0; font-size:14px; font-weight:600; color:#0f172a;">${name}</td>
                        </tr>
                        <tr>
                          <td style="padding:11px 14px; background-color:#f8fafc; border:1px solid #e2e8f0; font-size:13px; font-weight:600; color:#475569;">Email Address</td>
                          <td style="padding:11px 14px; background-color:#ffffff; border:1px solid #e2e8f0; font-size:14px;"><a href="mailto:${email}" style="color:#003B95; text-decoration:none; font-weight:600;">${email}</a></td>
                        </tr>
                        <tr>
                          <td style="padding:11px 14px; background-color:#f8fafc; border:1px solid #e2e8f0; font-size:13px; font-weight:600; color:#475569;">Phone Number</td>
                          <td style="padding:11px 14px; background-color:#ffffff; border:1px solid #e2e8f0; font-size:14px; color:#0f172a;">${phone || '<span style="color:#94a3b8;">Not provided</span>'}</td>
                        </tr>
                        <tr>
                          <td style="padding:11px 14px; background-color:#f8fafc; border:1px solid #e2e8f0; font-size:13px; font-weight:600; color:#475569;">Website URL</td>
                          <td style="padding:11px 14px; background-color:#ffffff; border:1px solid #e2e8f0; font-size:14px; color:#0f172a;">${website ? `<a href="${website}" style="color:#003B95; text-decoration:none;">${website}</a>` : '<span style="color:#94a3b8;">Not provided</span>'}</td>
                        </tr>
                      </table>
                      <h2 style="margin:0 0 12px 0; font-size:16px; font-weight:700; color:#003B95; text-transform:uppercase; letter-spacing:0.6px;">Message</h2>
                      <div style="background-color:#f8fafc; border-left:4px solid #003B95; border-top:1px solid #e2e8f0; border-right:1px solid #e2e8f0; border-bottom:1px solid #e2e8f0; border-radius:0 6px 6px 0; padding:16px 18px; font-size:14px; line-height:1.65; color:#1e293b; white-space:pre-line;">${message}</div>
                      <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:26px;">
                        <tr>
                          <td align="left">
                            <a href="mailto:${email}?subject=Re: Your Inquiry with TRDFIN Support Services" style="display:inline-block; background-color:#003B95; color:#ffffff; text-decoration:none; font-size:14px; font-weight:600; padding:12px 24px; border-radius:6px;">Reply to ${name} &rarr;</a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td style="background-color:#0f172a; padding:20px 30px; text-align:center; color:#94a3b8; font-size:12px; line-height:1.6;">
                      <strong style="color:#ffffff; font-size:13px;">TRDFIN Support Services Pvt Ltd</strong><br />
                      Kovilambakkam, Chennai, Tamil Nadu 600129, India<br />
                      <span style="color:#53C8ED;">reach@trdfin.in</span> &bull; +91 97907 49449 &bull; <a href="https://www.trdfin.in" style="color:#53C8ED; text-decoration:none;">www.trdfin.in</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
    });

    res.status(200).json({ success: true, message: 'Email sent successfully' });
  } catch (error) {
    console.error('SMTP Error:', error);
    res.status(500).json({ success: false, error: error.message || 'Failed to send email' });
  }
});
app.use(express.static(path.join(__dirname, '../dist')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});
app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`);
});