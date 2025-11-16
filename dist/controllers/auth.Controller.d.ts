import { Request, Response } from "express";
declare function signup(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function authenticate(req: any, res: Response): Promise<Response<any, Record<string, any>>>;
export declare const loginHandler: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export { signup };
//# sourceMappingURL=auth.controller.d.ts.map