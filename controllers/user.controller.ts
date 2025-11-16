import { Response } from "express"
import UserService from "../services/user.js"
export const updateUser = async (req: any, res: Response) => {
    try {
        const userId = req.user._id
        const newDetails = req.body
        const data = await new UserService({ userId, newDetails }).updateUser()
        if (!data.success) {
            return res.status(400).json(data)
        }
        res.status(200).json({ success: true, message: "User profile updated successfully" })
    } catch (error: any) {
        console.log(error)
        return res.status(400).json({ success: false, message: error.message || "Unable to update user" })
    }
}