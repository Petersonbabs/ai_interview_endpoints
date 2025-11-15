import nodemailer from "nodemailer";
declare const transporter: nodemailer.Transporter<import("nodemailer/lib/smtp-transport").SentMessageInfo, import("nodemailer/lib/smtp-transport").Options>;
export declare const sendEmail: ({ Subject, Email, Html }: {
    Email: string | string[];
    Subject: string;
    Html: string;
}) => Promise<void>;
export default transporter;
//# sourceMappingURL=nodemailer.d.ts.map