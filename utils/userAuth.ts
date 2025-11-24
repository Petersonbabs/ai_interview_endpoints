import { Request, Response, NextFunction, RequestHandler } from "express";
import BaseController from "../utils/baseController.js";
import { handleCastErrorExceptionForInvalidObjectId, isCastError, throwError } from "../utils/handleErrors.js";
import BlacklistedTokenModel from "../models/blackListedToken.js"
import { JWT_EXP, JWT_SECRET } from "../core/config.js"
import jwt from "jsonwebtoken"
import userModel from "../models/user.model.js";
import constants from "./constants.js";

export async function generateAuthToken(payload: any) {
    return jwt.sign(payload, JWT_SECRET!, { expiresIn: "30d" });
}

// ✅ Express-compliant middleware
export const authenticate: RequestHandler = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const jwtPayload = decodeJwtToken(req);
        const blacklistedToken = await BlacklistedTokenModel.findOne({ token: jwtPayload.token})
        if(blacklistedToken){
            return res.status(403).json({success: false, message: "This token has been invalidated"})
        }
        const user = await getUserPayload(jwtPayload);

        // Attach to request
        (req as any).token = jwtPayload.token;
        (req as any).user = user;

        next();
    } catch (e: any) {
        return new BaseController().error(res, {
            code: 401,
            message: e.message || "Unauthorized access",
        });
    }
};

// ✅ Decode the JWT from header
function decodeJwtToken(req: Request) {
    const authorization = req.headers.authorization ?? "";

    if (!authorization) {
        throwError("Authentication failed. Please login.", 401);
    }

    const [bearer, token] = authorization.split(" ");
    if (bearer !== "Bearer" || !token) {
        throwError("Invalid token format.", 401);
    }

    const jwtPayload: any = verifyToken(token as string);
   
    jwtPayload.token = token;
    return jwtPayload;
}

// ✅ Verify token using your secret
function verifyToken(token: string) {
    return jwt.verify(token, JWT_SECRET as string);
}

// ✅ Get user from DB using payload
async function getUserPayload(payload: any) {
    const userId = payload.id || payload.userId;
    return getUsersPayload(userId);
}

async function getUsersPayload(userId: string) {
    return await userModel.findById(userId)
        .orFail(() => throwError("Access denied. Please login or create an account.", 401))
        .catch((error: any) =>
            isCastError(error)
                ? handleCastErrorExceptionForInvalidObjectId()
                : error
        );
}

// Permission for users
export function permit(roles: string[]) {
    return (req: any, res: Response, next: NextFunction) => {
        const isAuthorized = roles.includes(req.user.role);
        if (!isAuthorized) {
            return new BaseController().error(res, {
                code: 403,
                message: "Unauthorized Access. Contact the admin.",
            });
        }

        next();
    };
}

export function isVerified(req: any, res: Response, next: NextFunction) {
    try {
        if (!req.user.isVerified) res.status(403).json({ success: false, message: "You must be verified to perform this action" })
        next()
    } catch (error: any) {
        console.log(error)
        res.status(400).json({ success: false, message: error.message || "Error while verifying user", error })
    }
}



// PERMISSION
// ROLES
export const admin = constants.USER_ROLE.Admin
export const superAdmin = constants.USER_ROLE.Super_Admin
export const User = constants.USER_ROLE.User






export const onlyAdminAndSuperAdmin = permit([admin, superAdmin])

