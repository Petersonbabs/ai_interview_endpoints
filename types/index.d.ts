import { EXPERIENCE_LEVEL, JOB_TYPE } from "../constants/job";

export enum GENDER {
    MALE = "MALE",
    FEMALE = "FEMALE"
}

interface IUser {
    name: string;
    email: string;
    password: string;
    resume: boolean;
    profession: string;
    jobRole: string;
    phoneNumber: string;
    linkedinUrl: string;
    country:string;
    experienceLevel: EXPERIENCE_LEVEL;
    jobType: JOB_TYPE;
    techStack: string[];
    gender: GENDER;
    interviewsTaken: number;
    freeInterviewLimit: number;
    subscription?: {
        plan: "FREE" | "PRO";
        activatedAt: Date;
        expiresAt: Date;

    };
    provider: "google" | "linkedin" | "email";
}