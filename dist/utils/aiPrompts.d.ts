import { EXPERIENCE_LEVEL } from "../constants/job";
import { InterviewType } from "../types/interview";
export interface GenerateInterviewParams {
    interviewType: InterviewType;
    numOfQuestions?: number;
    role: string;
    techStack: string[];
    experienceLevel: EXPERIENCE_LEVEL;
}
export declare const interviewQuestionsPropmt: (data: GenerateInterviewParams) => string;
//# sourceMappingURL=aiPrompts.d.ts.map