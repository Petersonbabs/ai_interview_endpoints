import { EXPERIENCE_LEVEL } from "../constants/job";
import { InterviewType, TranscriptEntry } from "../types/interview";
export interface GenerateInterviewParams {
    interviewType: InterviewType;
    numOfQuestions?: number;
    role: string;
    techStack: string[];
    experienceLevel: EXPERIENCE_LEVEL;
}
export declare const interviewQuestionsPropmt: (data: GenerateInterviewParams) => string;
export interface GenerateFeedbackParams {
    candidateName: string;
    role: string;
    interviewType: InterviewType;
    experienceLevel: EXPERIENCE_LEVEL;
    questions: string[];
    interviewMode: "text" | "audio" | "video";
    transcript: TranscriptEntry[];
    audioTimestamps: boolean;
    rubrics?: string[];
}
export declare const feedbackPrompt: (data: GenerateFeedbackParams) => string;
//# sourceMappingURL=aiPrompts.d.ts.map