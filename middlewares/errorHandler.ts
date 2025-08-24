import { Request, Response } from "express";

const errorHandler = (err: any, req: Request, res: Response) => {
    res.status(500).json({
        message: "Something went wrong",
        success: false,
        error: err.message || "Internal Server Error",
        stack: process.env.NODE_ENV === "production" ? null : err.stack,
        code: err.code || 500
    })
}



export default errorHandler;