export const sendAdminPassword = (name, email, password) => {
    return `
    <html>
    <body>
        <h2>Welcome to Prep Mirrors, ${name}!</h2>
        <p>Your admin account has been created successfully. Below are your login details:</p>
        <ul>
            <li><strong>Email:</strong> ${email}</li>
            <li><strong>Password:</strong> ${password}</li>
        </ul>
        <p>Please change your password after your first login for security purposes.</p>
        <p>Best regards,<br/>The Prep Mirrors Team</p>
    </body>
    </html>
    `;
};
export const resetPasswordTemplate = (name, otp) => {
    return `
  <html>
    <body style="font-family: Arial, sans-serif; background-color: #f9f9f9; margin: 0; padding: 0;">
      <table width="100%" cellspacing="0" cellpadding="0">
        <tr>
          <td align="center" style="padding: 40px 0;">
            <table width="600" cellspacing="0" cellpadding="0" style="background: #ffffff; border-radius: 8px; box-shadow: 0 2px 6px rgba(0,0,0,0.1); padding: 30px;">
              <tr>
                <td style="text-align: center;">
                  <h2 style="color: #333333; margin-bottom: 20px;">Password Reset Request</h2>
                  <p style="color: #555555; font-size: 15px; line-height: 1.5;">
                    Hello ${name}, We received a request to reset your password. Use the OTP below to reset it:
                  </p>
                  <div style="margin: 25px 0;">
                    <span style="display: inline-block; background: #4CAF50; color: #ffffff; font-size: 22px; letter-spacing: 4px; font-weight: bold; padding: 15px 25px; border-radius: 6px;">
                      ${otp}
                    </span>
                  </div>
                  <p style="color: #555555; font-size: 15px; line-height: 1.5;">
                    This OTP is valid for <strong>15 minutes</strong>.
                  </p>
                  <p style="color: #777777; font-size: 13px; margin-top: 30px;">
                    If you did not request a password reset, you can safely ignore this email.
                  </p>
                  <p style="color: #333333; font-size: 14px; margin-top: 40px;">
                    Best regards, <br/>
                    <strong>The Prep Mirrors Team</strong>
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
  `;
};
//# sourceMappingURL=mailTemplates.js.map