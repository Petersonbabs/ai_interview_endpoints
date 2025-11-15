import { Response } from "express";
declare class BaseController {
    success(res: Response, data?: any, message?: string, httpStatus?: number): void;
    error(res: Response, error: {
        code: any;
        message: string;
    }): void;
}
export default BaseController;
//# sourceMappingURL=baseController.d.ts.map