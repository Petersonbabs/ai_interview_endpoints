import { Types, Document } from "mongoose";

type InterviewType = "Technical" | "Behavioral" | "Mixed"

interface IInterview extends Document {
    user: Types.ObjectId | IUser;
    title: string;
    questions: string[];
    interviewType: InterviewType;
    scheduledFor: Date;
    overallScore: number;
    duration: number;
    interviewer: string;
    createdAt: Date;
    updatedAt: Date;
    status: "Upcoming" | "Completed" | "In-progress";
}

interface TranscriptEntry {
    speaker: "interviewer" | "candidate";
    message: string;
    timestamp?: string;
}

