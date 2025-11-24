import { GenerateFeedbackParams, GenerateInterviewParams } from "../utils/aiPrompts";
declare class InterviewService {
    data: any;
    errors: string[];
    userId?: string;
    sessionId?: string;
    constructor(data: any, userId?: string, sessionId?: string);
    private validateInput;
    createInterview(): Promise<(import("mongoose").Document<unknown, {}, import("../types/interview").IInterview, {}, {}> & import("../types/interview").IInterview & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | {
        success: boolean;
        error: string[];
    }>;
    generateInterviewQuestions(data: GenerateInterviewParams): Promise<any>;
    fetchUserInterviews(): Promise<{
        success: boolean;
        pagination: {
            total: number;
            page: number;
            limit: number;
            pages: number;
        };
        interviews: (import("mongoose").Document<unknown, {}, import("../types/interview").IInterview, {}, {}> & import("../types/interview").IInterview & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
    fetchInterviewById(interviewId: string): Promise<import("mongoose").Document<unknown, {}, import("../types/interview").IInterview, {}, {}> & import("../types/interview").IInterview & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    updateInterview(interviewId: string, updateData: any): Promise<import("mongoose").Document<unknown, {}, import("../types/interview").IInterview, {}, {}> & import("../types/interview").IInterview & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    deleteInterview(interviewId: string): Promise<{
        success: boolean;
        message: string;
    }>;
    generateFeedback(data: GenerateFeedbackParams): Promise<(import("mongoose").Document<unknown, {}, import("../models/feedback.model").IFeedback, {}, {}> & import("../models/feedback.model").IFeedback & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | {
        success: boolean;
        error: string[];
    }>;
    getInterviewFeedback(): Promise<(import("mongoose").Document<unknown, {}, import("../models/feedback.model").IFeedback, {}, {}> & import("../models/feedback.model").IFeedback & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }) | {
        success: boolean;
        error: string[];
    } | null>;
}
export default InterviewService;
//# sourceMappingURL=interviewService.d.ts.map