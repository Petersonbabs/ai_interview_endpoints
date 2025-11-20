import { Resend } from "resend";
import { RESEND_API_KEY } from "../core/config.js";

const resend = new Resend(RESEND_API_KEY);

async function sendEmail({ Subject, Email, Html }: { Email: string | string[]; Subject: string; Html: string; }) {
    try {
        const response = await resend.emails.send({
            from: `Prep Mirrors`,
            to: typeof Email === "string" ? [Email] : Email,
            subject: Subject,
            html: Html,
        });
        if (response && !response.error) {
            const recipients = typeof Email === "string" ? [Email] : Email;
            recipients.forEach(email => {
                console.log(`email sent to: ${email}`);
            });
        }
        return response;
    } catch (error) {
        throw error;
    }
}

export {
    sendEmail
}