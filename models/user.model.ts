import mongoose from "mongoose";
import { GENDER, IUser } from "../types";
import { EXPERIENCE_LEVEL, JOB_TYPE } from "../constants/job";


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
    freeInterviewLimit: { type: Number, default: 3 }
}, { timestamps: true })


export default mongoose.model("users", userSchema)