import { NextFunction, Response } from "express";
export declare const checkPlan: (allowedPlans?: Array<"FREE" | "PRO">) => (req: any, res: Response, next: NextFunction) => void;
export declare const isSubscriber: (req: any, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=checkPlan.d.ts.map