import { NextFunction, Request, Response } from "express";
import AdminService from "../services/admin.js";

export const createAdminHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, email } = req.body
        if (!name || !email) {
            return res.status(400).json({ success: false, message: "All fields are required" })
        }
        const admin = await new AdminService(req.body).createAdmin()
        return res.status(201).json({ success: true, message: "Admin created successfully, check mail for password", admin })
    } catch (error) {
        console.log(error)
        next(error)
    }
}

export const loginAdminHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "All fields are required" })
        }
        const admin = await new AdminService(req.body).loginAdmin()
        if (!admin) {
            return res.status(400).json({ success: false, message: "Invalid email or password" })
        }
        return res.status(200).json({ success: true, message: "Admin logged in successfully", admin })
    } catch (error) {
        console.log(error)
        next(error)
    }
}

export const requestPasswordResetHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email } = req.body
        if (!email) {
            return res.status(400).json({ success: false, message: "Email is required" })
        }
        await new AdminService(req.body).requestPasswordReset()
        return res.status(200).json({ success: true, message: "OTP sent to email" })
    } catch (error) {
        console.log(error)
        next(error)
    }
}

export const resetPasswordHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, otp, newPassword } = req.body
        if (!email || !otp || !newPassword) {
            return res.status(400).json({ success: false, message: "All fields are required" })
        }
        await new AdminService(req.body).resetPassword()
        return res.status(200).json({ success: true, message: "Password reset successfully" })
    } catch (error) {
        console.log(error)
        return res.status(400).json({ success: false, message: (error as Error).message || "Failed to reset password" })
    }
}

export const logoutAdmin = async (req: any, res: Response, next: NextFunction) => {
    try {
        const token = req.headers.authorization.split(" ")[1]
        if (!token) {
            return res.status(400).json({ success: false, message: "Token is required" })
        }
        await new AdminService({ token }).logout()
        return res.status(200).json({ success: true, message: "Logout successfully" })
    } catch (error) {
        console.log(error)
        return res.status(400).json({ success: false, message: (error as Error).message || "Failed to logout" })
    }
}

export const getSubsHandler = async (req: any, res: Response, next: NextFunction) => {
    try {
        const data = await new AdminService({}).fetchAllSubscriptions()
        res.status(200).json({ success: true, data })
    } catch (error) {
        console.log(error)
        return res.status(400).json({ success: false, message: (error as Error).message || "Failed to fetch subscriptions" })
    }
}