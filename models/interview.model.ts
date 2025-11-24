import { Schema, model, Document, Types } from "mongoose";
import { IInterview } from "../types/interview.js";
import constants from "../utils/constants.js";

const InterviewSchema = new Schema<IInterview>({
    user: { type: Schema.Types.ObjectId, ref: "users", required: true },
    title: { type: String, required: true, trim: true },
    questions: { type: [String], required: true },
    interviewType: { type: String, enum: Object.values(constants.INTERVIEW_TYPES), required: true },
    scheduledFor: Date,
    overallScore: Number,
    duration: Number,
    interviewer: { type: String, default: "PrepMirrors Ai" },
    status: { type: String, enum: ["Upcoming", "Completed", "In-progress"] }
}, { timestamps: true });

const InterviewModel = model<IInterview>("Interview", InterviewSchema);
export default InterviewModel;