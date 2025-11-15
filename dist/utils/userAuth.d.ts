import { Response, NextFunction, RequestHandler } from "express";
export declare function generateAuthToken(payload: any): Promise<string>;
export declare const authenticate: RequestHandler;
export declare function permit(roles: string[]): (req: any, res: Response, next: NextFunction) => void;
export declare function isVerified(req: any, res: Response, next: NextFunction): void;
export declare const admin: string;
export declare const superAdmin: string;
export declare const User: string;
export declare const onlyAdminAndSuperAdmin: (req: any, res: Response, next: NextFunction) => void;
//# sourceMappingURL=userAuth.d.ts.map