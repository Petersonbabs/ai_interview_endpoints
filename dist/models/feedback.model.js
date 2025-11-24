import mongoose, { Schema } from "mongoose";
const FeedbackSchema = new Schema({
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
}, { timestamps: true });
export default mongoose.model("Feedback", FeedbackSchema);
//# sourceMappingURL=feedback.model.js.map