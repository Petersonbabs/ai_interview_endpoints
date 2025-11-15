import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();
const transporter = nodemailer.createTransport({
    service: 'gmail',
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
        user: process.env.GOOGLE_USER,
        pass: process.env.GOOGLE_APP_PASS
    }
});
transporter.verify((err, success) => {
    if (err) {
        console.log(err);
    }
    else {
        console.log("🚛 Mail server is ready to take messages");
    }
});
export const sendEmail = async ({ Subject, Email, Html }) => {
    try {
        const mailOptions = {
            from: process.env.GOOGLE_USER,
            to: Email,
            subject: Subject,
            html: Html
        };
        await transporter.sendMail(mailOptions);
        console.log("Email sent successfully to", Email);
    }
    catch (error) {
        console.error("Failed to send email:", error);
        throw error;
    }
};
export default transporter;
//# sourceMappingURL=nodemailer.js.map