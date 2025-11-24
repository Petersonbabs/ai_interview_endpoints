import { Response } from "express";
declare function createInterview(req: any, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
declare function getMyInterviews(req: any, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
declare function getInterviewById(req: any, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
declare function updateInterview(req: any, res: Response): Promise<Response<any, Record<string, any>>>;
declare function deleteInterview(req: any, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
declare function generateFeedback(req: any, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
declare function getInterviewFeedback(req: any, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
export { createInterview, getMyInterviews, getInterviewById, updateInterview, deleteInterview, generateFeedback, getInterviewFeedback };
//# sourceMappingURL=interview.controller.d.ts.map