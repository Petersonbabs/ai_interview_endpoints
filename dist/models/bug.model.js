// models/BugReport.ts
import { Schema, model, models, Types } from "mongoose";
const AttachmentSchema = new Schema({ url: { type: String, required: true }, filename: String, contentType: String, sizeBytes: Number });
const BugReportSchema = new Schema({
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true },
    reporter: { userId: { type: Types.ObjectId, ref: "User", sparse: true }, name: String, email: String, anonymous: { type: Boolean, default: false } },
    severity: { type: String, enum: ["low", "medium", "high", "critical"], default: "medium" },
    status: { type: String, enum: ["open", "triaged", "in_progress", "resolved", "closed", "wont_fix"], default: "open" },
    priority: { type: Number, min: 0, max: 5, default: 3 },
    stepsToReproduce: String,
    expectedResult: String,
    actualResult: String,
    environment: Schema.Types.Mixed,
    logs: String,
    attachments: [AttachmentSchema],
    tags: [String],
    assignedTo: { type: Types.ObjectId, ref: "User", sparse: true },
    seenByAdmin: { type: Boolean, default: false },
    comments: [{ author: { type: Types.ObjectId, ref: "User", sparse: true }, authorName: String, message: String, createdAt: { type: Date, default: Date.now } }],
    resolution: { resolvedBy: { type: Types.ObjectId, ref: "User", sparse: true }, resolutionNotes: String, resolvedAt: Date },
    meta: Schema.Types.Mixed,
}, { timestamps: true });
export default models.BugReport || model("BugReport", BugReportSchema);
//# sourceMappingURL=bug.model.js.map