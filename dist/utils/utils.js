import crypto from "crypto";
export function generateSecurePassword(length = 12) {
    const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerCase = "abcdefghijklmnopqrstuvwxyz";
    const digits = "0123456789";
    const specialChars = "!@#$%^&*()_+[]{}|;:',.<>?/`~";
    const allChars = upperCase + lowerCase + digits + specialChars;
    let password = "";
    password += upperCase[Math.floor(Math.random() * upperCase.length)];
    password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
    password += digits[Math.floor(Math.random() * digits.length)];
    password += specialChars[Math.floor(Math.random() * specialChars.length)];
    for (let i = 4; i < length; i++) {
        password += allChars[Math.floor(Math.random() * allChars.length)];
    }
    return password
        .split("")
        .sort(() => Math.random() - 0.5)
        .join("");
}
// GENERATE OTP
export function generateOTP(length = 6) {
    const digits = "0123456789";
    let otp = "";
    for (let i = 0; i < length; i++) {
        const idx = crypto.randomInt(0, digits.length);
        otp += digits[idx];
    }
    return otp;
}
//# sourceMappingURL=utils.js.map