import { NextFunction, Request, Response } from "express";
import blackListTokenModel from "../models/blackListedToken.js";
import adminModel from "../models/admin.model.js"
import jwt, { JwtPayload } from "jsonwebtoken";

export const isAdmin = async (req: any, res: Response, next: NextFunction) => {
    try {
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
            token = req.headers.authorization.split(" ")[1]
        }
        if (!token) {
            return res.status(403).json({
                success: false,
                message: "No token"
            })
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload & { email: string };
        const admin = await adminModel.findOne({ email: decoded.email })
        if (!admin) {
            return res.status(403).json({
                success: false,
                message: "Invalid token"
            })
        }

        const blacklisted = await blackListTokenModel.findOne({ token })
        if (blacklisted) {
            return res.status(403).json({
                success: false,
                message: "Unauthorized"
            })
        }

        req.admin = admin
        next()
    } catch (error) {
        console.log(error)
        return res.status(400).json({
            error
        })
    }


}