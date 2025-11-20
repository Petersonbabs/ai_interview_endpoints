import { EXPERIENCE_LEVEL, JOB_TYPE } from "../constants/job.js";
export declare enum GENDER {
    MALE = "MALE",
    FEMALE = "FEMALE"
}
export type AuthProviders = "google" | "linkedin";
export interface IUser {
    name: string;
    email: string;
    password: string;
    resume: boolean;
    profession: string;
    targetRole: string;
    phoneNumber: string;
    linkedinUrl: string;
    country: string;
    experienceLevel: EXPERIENCE_LEVEL;
    jobType: JOB_TYPE;
    techStack: string[];
    gender: GENDER;
    interviewsTaken: number;
    signedWithThirdParty: boolean;
    freeInterviewLimit: number;
    subscription?: {
        plan: "FREE" | "PRO";
        activatedAt: Date;
        expiresAt: Date;
        allowedActions: string[];
        isActive: boolean;
    };
    profilePic: string;
    provider: AuthProviders;
    role: "user" | "admin";
    careerGoal: "first-job" | "switching" | "improving" | "advancing";
}
//# sourceMappingURL=index.d.ts.map