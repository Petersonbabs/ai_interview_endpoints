import mongoose, { Document, Types } from "mongoose";
export interface IFeedback extends Document {
    summary: string;
    hiring_likelihood_percent: number;
    strengths: string[];
    weaknesses: string[];
    scores: {
        communication: number | null;
        structure: number | null;
        content: number | null;
        problemSolving: number | null;
        technicalAccuracy: number | null;
        confidence: number | null;
    };
    score_justifications: {
        communication: string;
        structure: string;
        content: string;
        problemSolving: string;
        technicalAccuracy: string;
        confidence: string;
    };
    questions: {
        id: string | number | null;
        question_text: string;
        answer_summary: string;
        question_score: number | null;
        expected: string;
        did_well: string[];
        missed: string[];
        ideal_answer: string;
        evidence: {
            timestamp: string | null;
            text: string;
        }[];
    }[];
    practice_plan: {
        short_term: string[];
        medium_term: string[];
        resources: {
            title: string;
            type: "article" | "book" | "course" | "video";
            reason: string;
            link: string | null;
        }[];
    };
    explanation_of_hiring_probability: string;
    interviewId: Types.ObjectId;
    user: Types.ObjectId;
}
declare const _default: mongoose.Model<IFeedback, {}, {}, {}, mongoose.Document<unknown, {}, IFeedback, {}, {}> & IFeedback & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=feedback.model.d.ts.map