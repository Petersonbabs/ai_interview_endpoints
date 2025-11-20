import { EXPERIENCE_LEVEL } from "../constants/job";
import { InterviewType } from "../types/interview"

export interface GenerateInterviewParams {
    interviewType: InterviewType;
    numOfQuestions?: number;
    role: string;
    techStack: string[];
    experienceLevel: EXPERIENCE_LEVEL
}
export const interviewQuestionsPropmt = (data: GenerateInterviewParams) => {
    const { interviewType, numOfQuestions = 10, role, experienceLevel, techStack } = data
    return `
        You are an AI interview coach. Generate ${numOfQuestions} ${interviewType} interview questions for a candidate applying as a ${role} with ${experienceLevel} experience. 
        Focus on ${techStack || 'relevant technologies for the role'}.
        - Output only the questions, numbered from 1 to ${numOfQuestions}.
        - Do not provide answers.
        - Keep questions clear, concise, and realistic for an actual interview.
        - Include a mix of difficulty levels appropriate for a ${experienceLevel} candidate.
        - If ${interviewType === "Technical"}, include problem-solving and coding challenges relevant to ${techStack}.
        - If ${interviewType === "Behavioral"}, include scenario-based and soft-skills questions.
        - If ${interviewType === "Mixed"},  include both problem-solving and coding challenges relevant to ${techStack}, scenario-based and soft-skills questions.

        Please return only the questions, without any additional text.
            The questions are going to be read by a voice assistant so do not use "/", "\", "|" or "*" or any other special characters which might break the voice assistant.
             Return the questions formatted like this:
             ["Question 1", "Question 2", "Question 3"]
            
        .trim();
    `
}