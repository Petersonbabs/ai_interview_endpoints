import { NextFunction, Response } from "express";
import BugReport from "../models/bug.model.js"

// submit a report
exports.createReport = async (req: any, res: Response, next: NextFunction) => {
    try {
        // example: attachments handled by multer/cloudinary -> provide array of {url, filename}
        const { title, description, stepsToReproduce, expectedResult, actualResult, severity, environment, reporter } = req.body;
        const attachments = req.files?.map((f:any) => ({ url: f.path || f.secure_url, filename: f.originalname })) || [];

        const report = await BugReport.create({
            title,
            description,
            stepsToReproduce,
            expectedResult,
            actualResult,
            severity,
            environment,
            attachments,
            reporter,
            meta: {
                ip: req.ip,
                userAgent: req.get("User-Agent"),
            },
        });

        // Optionally notify admins here (email, Slack, etc.)
        res.status(201).json({ success: true, data: report });
    } catch (err) {
        next(err);
    }
};

// list reports (with simple pagination + filters)
exports.listReports = async (req: any, res: Response, next: NextFunction) => {
    try {
        const { page = 1, limit = 20, status, severity, q } = req.query;
        const filter: { status: string, severity: number, $text: any } = { severity: 0, status: "", $text: "" };
        if (status) filter.status = status;
        if (severity) filter.severity = severity;
        if (q) filter.$text = { $search: q }; // add text index if desired

        const reports = await BugReport.find(filter)
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(Number(limit));

        const total = await BugReport.countDocuments(filter);
        res.json({ success: true, data: reports, meta: { total, page: Number(page), limit: Number(limit) } });
    } catch (err) {
        next(err);
    }
};

// update status / assign / add comment
exports.updateReport = async (req: any, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        const report = await BugReport.findByIdAndUpdate(id, updates, { new: true });
        res.json({ success: true, data: report });
    } catch (err) {
        next(err);
    }
};
