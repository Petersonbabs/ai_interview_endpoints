import { Response } from "express";
import InterviewService from "../services/interviewService.js";
import InterviewModel from "../models/interview.model.js";

async function createInterview(req: any, res: Response) {
    try {
        const userId = req.user?._id
        const interviewService = new InterviewService(req.body, userId)
        const result = await interviewService.createInterview()
        res.status(200).json({ success: true, interview: result })
    } catch (error: any) {
        console.log(error)
        return res.status(400).json({ success: false, message: error.message || "Unable to create interview" })
    }
}

async function getMyInterviews(req: any, res: Response) {
    try {
        const userId = req.user?._id
        const interviewService = new InterviewService({ ...req.query }, userId)
        const result = await interviewService.fetchUserInterviews()
        res.status(200).json(result)
    } catch (error: any) {
        console.log(error)
        return res.status(400).json({ success: false, message: error.message || "Unable to fetch interview" })
    }
}

async function getInterviewById(req: any, res: Response) {
    try {
        const userId = req.user?._id
        const { interviewId } = req.params
        const interviewService = new InterviewService({}, userId)
        const result = await interviewService.fetchInterviewById(interviewId)
        res.status(200).json({ success: true, interview: result })
    }
    catch (error: any) {
        console.log(error)
        return res.status(400).json({ success: false, message: error.message || "Unable to fetch interview" })
    }
}

// ====================
// UPDATE INTERVIEW SCORE & DURATION
// ====================
async function updateInterview(req: any, res: Response) {
    try {
        const { interviewId } = req.params
        const userId = req.user?._id
        const interviewService = new InterviewService({}, userId)
        const interview = await interviewService.updateInterview(interviewId, req.body)
        return res.status(200).json({ success: true, interview })
    } catch (error: any) {
        console.log(error)
        return res.status(400).json({ success: false, message: error.message || "Unable to update interview" })
    }
}

async function deleteInterview(req: any, res: Response) {
    try {
        const { interviewId } = req.params
        const userId = req.user?._id
        const interviewService = new InterviewService({}, userId)
        const result = await interviewService.deleteInterview(interviewId)
        res.status(200).json(result)
    } catch (error: any) {
        console.log(error)
        return res.status(400).json({ success: false, message: error.message || "Unable to delete interview" })
    }
}

async function generateFeedback(req: any, res: Response) {
    try {
        const { interviewId } = req.params
        const userId = req.user?._id
        const interviewService = new InterviewService({ interviewId }, userId)
        const result = await interviewService.generateFeedback({ ...req.body })
        res.status(200).json(result)
    } catch (error: any) {
        console.log(error)
        return res.status(400).json({ success: false, message: error.message || "Unable to generate interview" })
    }
}


async function getInterviewFeedback(req: any, res: Response) {
    try {
        const { interviewId } = req.params
        const userId = req.user?._id
        const interviewService = new InterviewService({ interviewId }, userId)
        const result = await interviewService.getInterviewFeedback()
        res.status(200).json(result)
    } catch (error: any) {
        console.log(error)
        return res.status(400).json({ success: false, message: error.message || "Unable to generate interview" })
    }
}

export {
    createInterview,
    getMyInterviews,
    getInterviewById,
    updateInterview,
    deleteInterview,
    generateFeedback,
    getInterviewFeedback
}