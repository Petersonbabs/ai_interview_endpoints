import adminModel from "../models/admin.model.js";
import { resetPasswordTemplate, sendAdminPassword } from "../utils/mailTemplates.js";
import { generateOTP, generateSecurePassword } from "../utils/utils.js";
import { sendEmail } from "../integrations/nodemailer.js";
import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import blackListedTokens from "../models/blackListedToken.js"
import { getAllSubcriptions } from "../integrations/flutterwave.js"

class AdminService {
    data: any;
    error: string[];
    constructor(data: any) {
        this.data = data;
        this.error = [];
    }

    async createAdmin() {
        const { email, name } = this.data;
        if (!email || !name) {
            this.error.push("All fields are required");
            return;
        }
        try {
            const adminExists = await adminModel.findOne({ email });
            if (adminExists) {
                throw new Error("Admin with this email already exists");
            }
            const securePassword = generateSecurePassword(8)
            const salt = await bcrypt.genSalt(10);
            const password = await bcrypt.hash(securePassword, salt);
            const newAdmin = new adminModel({ ...this.data, password });
            if (!newAdmin) {
                this.error.push("Error creating admin");
                return;
            }
            sendEmail(
                {
                    Email: email,
                    Subject: "Admin Account Created",
                    Html: sendAdminPassword(name, email, securePassword)
                }
            )
            await newAdmin.save();

        } catch (error) {
            throw error;
        }
    }

    async loginAdmin() {
        const { email, password } = this.data;
        if (!email || !password) {
            this.error.push("All fields are required");
            return;
        }
        try {
            const admin = await adminModel.findOne({ email }).select("+password");
            if (!admin) {
                this.error.push("Invalid email or password");
                return;
            }
            const isMatch = await bcrypt.compare(password, admin.password);
            console.log(isMatch)
            if (!isMatch) {
                this.error.push("Invalid email or password");
                return;
            }
            const token = jwt.sign({ id: admin._id, email }, process.env.JWT_SECRET as string, { expiresIn: process.env.JWT_EXP as string || '2d' } as SignOptions);
            return { message: "Login successful", token };
        } catch (error) {
            throw error;
        }
    }

    async requestPasswordReset() {
        // Implementation for requesting a password reset
        const { email } = this.data;
        if (!email) {
            this.error.push("Email is required");
            return;
        }
        try {
            const admin = await adminModel.findOne({ email });
            if (!admin) {
                throw new Error("Admin with this email does not exist");
            }
            // Generate a password reset token and send email logic here
            admin.resetOtp = generateOTP(6)
            admin.resetOtpExpiry = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes from now 
            await admin.save();
            sendEmail({
                Email: email,
                Subject: "Password Reset Request",
                Html: resetPasswordTemplate(admin.name, admin.resetOtp as string)
            })

        } catch (error) {
            throw error;
        }
    }

    async resetPassword() {
        const { email, otp, newPassword } = this.data;
        if (!email || !otp || !newPassword) {
            this.error.push("All fields are required");
            return;
        }
        try {
            const admin = await adminModel.findOne({ email });
            if (!admin) {
                throw new Error("Admin with this email does not exist");
            }
            if (admin.resetOtp !== otp || (admin.resetOtpExpiry as Date) < new Date()) {
                throw new Error("Invalid or expired OTP");
            }
            const salt = await bcrypt.genSalt(10);
            admin.password = await bcrypt.hash(newPassword, salt);
            admin.resetOtp = undefined;
            admin.resetOtpExpiry = undefined;;
            await admin.save();
        } catch (error) {
            throw error;
        }
    }

    async logout() {
        const { token } = this.data
        if (!token) {
            throw new Error("Token is required")
        }
        try {
            await blackListedTokens.create({ token })
            return {}
        } catch (error) {
            throw error
        }
    }

    async fetchAllSubscriptions() {
        const subs = await getAllSubcriptions()
        return subs
    }
}

export default AdminService;