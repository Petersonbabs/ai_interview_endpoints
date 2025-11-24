import mongoose, { Schema, Document, Types } from "mongoose";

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
        evidence: { timestamp: string | null; text: string }[];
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

const FeedbackSchema: Schema = new Schema(
    {
        interviewId: { type: Schema.Types.ObjectId, ref: "Interview" },
        user: { type: Schema.Types.ObjectId, ref: "users" },
        summary: { type: String, required: true },
        hiring_likelihood_percent: { type: Number, required: true, min: 0, max: 100 },
        strengths: [{ type: String, default: [] }],
        weaknesses: [{ type: String, default: [] }],
        scores: {
            communication: { type: Number, default: null },
            structure: { type: Number, default: null },
            content: { type: Number, default: null },
            problemSolving: { type: Number, default: null },
            technicalAccuracy: { type: Number, default: null },
            confidence: { type: Number, default: null },
        },
        score_justifications: {
            communication: { type: String, default: "" },
            structure: { type: String, default: "" },
            content: { type: String, default: "" },
            problemSolving: { type: String, default: "" },
            technicalAccuracy: { type: String, default: "" },
            confidence: { type: String, default: "" },
        },
        questions: [
            {
                id: { type: Schema.Types.Mixed, default: null },
                question_text: { type: String, required: true },
                answer_summary: { type: String, required: true },
                question_score: { type: Number, default: null },
                expected: { type: String, default: "" },
                did_well: [{ type: String, default: [] }],
                missed: [{ type: String, default: [] }],
                ideal_answer: { type: String, default: "" },
                evidence: [
                    {
                        timestamp: { type: String, default: null },
                        text: { type: String, required: true },
                    },
                ],
            },
        ],
        practice_plan: {
            short_term: [{ type: String, default: [] }],
            medium_term: [{ type: String, default: [] }],
            resources: [
                {
                    title: { type: String, required: true },
                    type: { type: String, enum: ["article", "book", "course", "video"], required: true },
                    reason: { type: String, required: true },
                    link: { type: String, default: null },
                },
            ],
        },
        explanation_of_hiring_probability: { type: String, default: "" },
    },
    { timestamps: true }
);

export default mongoose.model<IFeedback>("Feedback", FeedbackSchema);
