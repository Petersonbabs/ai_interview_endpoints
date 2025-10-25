import mongoose from "mongoose";
import { GENDER, IUser } from "../types";
import { EXPERIENCE_LEVEL, JOB_TYPE } from "../constants/job";
import { SUBSCRIPTION_PLANS } from "../constants/subscrition";


const userSchema = new mongoose.Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false }, // select:false hides it by default
    resume: { type: Boolean, default: false },
    profession: { type: String, required: true },
    jobRole: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    linkedinUrl: { type: String, required: true },
    country: { type: String, required: true },
    experienceLevel: {
        type: String,
        enum: Object.values(EXPERIENCE_LEVEL),
        required: true
    },
    jobType: {
        type: String,
        enum: Object.values(JOB_TYPE),
        required: true
    },
    techStack: { type: [String], default: [] },
    gender: {
        type: String,
        enum: Object.values(GENDER),
        required: true
    },
    interviewsTaken: { type: Number, default: 0 },
    freeInterviewLimit: { type: Number, default: 3 },
    subscription: {
        plan: { type: String, enum: SUBSCRIPTION_PLANS, default: SUBSCRIPTION_PLANS.FREE },
        activatedAt: { type: Date },
        expiresAt: { type: Date }
    },
    provider: { type: String, enum: ["google", "linkedin", "email"] }
}, { timestamps: true })


export default mongoose.model("users", userSchema)