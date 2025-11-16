import { IUser } from "../types/index.js"
import { NextFunction, Response } from "express"

export const checkPlan = (allowedPlans: Array<"FREE" | "PRO"> = []) => {
    return (req: any, res: Response, next: NextFunction) => {
        // const user = req.user as IUser | undefined;

        // if (!user || !user.subscription) {
        //     return res.status(403).json({
        //         message: "Upgrade your plan to access this feature."
        //     });
        // }
        // const plan = user.subscription.plan;

        // if (!allowedPlans.includes(plan)) {
        //     return res.status(403).json({
        //         message: "Upgrade your plan to access this feature."
        //     });
        // }

        next();
    };
};

