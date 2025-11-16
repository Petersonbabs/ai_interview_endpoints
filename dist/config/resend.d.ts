declare function sendEmail({ Subject, Email, Html }: {
    Email: string | string[];
    Subject: string;
    Html: string;
}): Promise<import("resend").CreateEmailResponse>;
export { sendEmail };
//# sourceMappingURL=resend.d.ts.map