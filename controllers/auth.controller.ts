import { Request, Response } from "express";
import UserService from "../services/user.js";
import jwt from "jsonwebtoken"
import blackListTokenModel from "../models/blackListedToken.js";
import userModel from "../models/user.model.js";


async function signup(req: Request, res: Response) {
    try {
        const user = await new UserService(req.body).createUser();
        if (user?.errors) {
            return res.status(400).json({ errors: user.errors });
        }
        return res.status(201).json({ success: true, message: "User created successfully", token: user.token });
    } catch (error: any) {
        console.log(error)
        return res.status(400).json({ success: false, message: "Unable to create user", error: error.message || error });
    }
}

export async function authenticate(req: any, res: Response) {
    try {
        let token;
        //1. check if there's token
        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
            token = req.headers.authorization.split(" ")[1]
        }

        if (!token) {
            return res.status(403).json({
                success: false,
                message: "Token is required"
            })
        }

        // 2. validate the token and its expiration
        const { email } = jwt.verify(token, process.env.jwt_secret!) as any
        // console.log(decoded)

        // 3. check if it has not been blacklisted
        const isBlacklisted = await blackListTokenModel.findOne({ token })
        if (isBlacklisted) {
            return res.status(403).json({
                success: false,
                message: "Token is invalid: blacklisted"
            })
        }


        // 4. Find the user with the payload
        const user = await userModel.findOne({ email })
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        return res.status(200).json({
            success: true,
            user
        })
    } catch (error: any) {
        // console.log(error)
        if (error.message === "jwt malformed") {
            return res.status(400).json({ success: false, message: "Token is invalid" })
        } else if (error.message === "jwt expired") {
            return res.status(400).json({ success: false, message: "TOken has expired. kindly login again" })
        } else {
            return res.status(400).json({ success: false, message: error.message || "something went wrong" })
        }
    }
}

export const loginHandler = async (req: Request, res: Response) => {
    try {
        const data = await new UserService({}).login(req.body)
        return res.status(200).json({ message: "Login successfully", ...data });
    } catch (error: any) {
        console.log(error)
        return res.status(400).json({ error: error.message || error })
    }
}

export {
    signup
}