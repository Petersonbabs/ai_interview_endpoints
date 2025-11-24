import { generateObject, generateText } from "ai";
import { SUBSCRIBER_ACTIONS, SUBSCRIPTION_PLANS, USER_ACTIONS } from "../constants/actions.js";
import InterviewModel from "../models/interview.model.js";
import userModel from "../models/user.model.js";
import googleAi from "../config/gemini.js";
import { feedbackPrompt, GenerateFeedbackParams, GenerateInterviewParams, interviewQuestionsPropmt } from "../utils/aiPrompts.js";
import { feedbackSchema, questionsSchema } from "../validators/interviewSchema.js";
import feedbackModel from "../models/feedback.model.js";

class InterviewService {
    data: any;
    errors: string[];
    userId?: string;
    sessionId?: string;
    constructor(data: any, userId?: string, sessionId?: string) {
        this.data = data;
        this.userId = userId;
        this.sessionId = sessionId;
        this.errors = [];
    }

    private validateInput(requiredFields: string[]) {
        requiredFields.forEach((field) => {
            if (!this.data[field] || this.data[field].toString().trim() === "") {
                this.errors?.push(`${field} is required`);
            }
        });
        return this.errors?.length === 0;
    }


    // ====================
    // CREATE INTERVIEW
    // ====================
    async createInterview() {
        const { interviewType, numOfQuestions = 10, role, experienceLevel, techStack } = this.data
        try {
            if (!this.validateInput(["interviewType", "role", "experienceLevel"])) {
                return { success: false, error: this.errors }
            }
            const data: GenerateInterviewParams = { interviewType, numOfQuestions, role, experienceLevel, techStack }
            const questions = await this.generateInterviewQuestions(data)
            const interview = await InterviewModel.create({ user: this.userId, questions, ...this.data, title: `${role} ${interviewType} Interview` })
            return interview
        } catch (error: any) {
            console.log(error)
            throw new Error(error.message || "Unablae to creat inteview")
        }
    }

    async generateInterviewQuestions(data: GenerateInterviewParams) {
        const { text: questions } = await generateText({
            model: googleAi("gemini-2.5-flash"),
            prompt: interviewQuestionsPropmt(data),
        })
        return JSON.parse(questions)
    }

    // ====================
    // FETCH MY INTERVIEWS
    // ====================
    async fetchUserInterviews() {
        const { page = 1, limit = 10, status = "Completed" } = this.data
        const filter: any = { user: this.userId }
        if (status) {
            filter.status = { $regex: status, $options: 'i' }
        }
        const interviews = await InterviewModel.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit)
        const total = await InterviewModel.countDocuments(filter)

        return {
            success: true,
            pagination: {
                total,
                page: Number(page),
                limit: Number(limit),
                pages: Math.ceil(total / Number(limit))
            },
            interviews,
        }
    }

    // ====================
    // FETCH INTERVIEW BY ID
    // ==================
    async fetchInterviewById(interviewId: string) {
        const interview = await InterviewModel.findOne({ _id: interviewId, user: this.userId })
        if (!interview) {
            throw new Error("Interview not found")
        }
        return interview
    }

    // ====================
    // UPDATE INTERVIEW
    // ==================
    async updateInterview(interviewId: string, updateData: any) {
        try {
            const interview = await InterviewModel.findOneAndUpdate(
                { _id: interviewId, user: this.userId },
                updateData,
                { new: true }
            );
            if (!interview) {
                throw new Error("Interview not found or you do not have permission to update it.");
            }
            return interview;
        } catch (error: any) {
            console.log(error);
            throw new Error(error.message || "Unable to update interview");
        }
    }

    // ====================
    // DELETE INTERVIEW
    // ==================
    async deleteInterview(interviewId: string) {
        try {
            const interview = await InterviewModel.findOneAndDelete(
                { _id: interviewId, user: this.userId }
            );
            if (!interview) {
                throw new Error("Interview not found or you do not have permission to delete it.");
            }
            return { success: true, message: "Interview deleted successfully." };
        } catch (error: any) {
            console.log(error);
            throw new Error(error.message || "Unable to delete interview");
        }
    }

    // =====================
    //   GENERATE FEEDBACK
    // =====================
    async generateFeedback(data: GenerateFeedbackParams) {
        const { interviewId } = this.data
        if (!this.validateInput(["interviewId"])) {
            return { success: false, error: this.errors }
        }
        const { object: feedback } = await generateObject({
            model: googleAi("gemini-2.5-flash"),
            prompt: feedbackPrompt(data),
            schema: feedbackSchema
        })
        const newFeedback = await feedbackModel.create({ ...feedback, interviewId, user: this.userId })
        return newFeedback
    }

    // =====================
    //   GET INTERVIEW FEEDBACK
    // =====================
    async getInterviewFeedback() {
        const { interviewId } = this.data
        if (!this.validateInput(["interviewId"])) {
            return { success: false, error: this.errors }
        }
        return feedbackModel.findOne({ interviewId })
    }
}

export default InterviewService;
