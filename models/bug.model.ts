// models/BugReport.ts
import { Schema, model, models, Document, Types } from "mongoose";

interface Attachment {
  url: string;
  filename?: string;
  contentType?: string;
  sizeBytes?: number;
}

interface Comment {
  author?: Types.ObjectId;
  authorName?: string;
  message: string;
  createdAt?: Date;
}

export interface IBugReport extends Document {
  title: string;
  description: string;
  reporter?: {
    userId?: Types.ObjectId;
    name?: string;
    email?: string;
    anonymous?: boolean;
  };
  severity: "low" | "medium" | "high" | "critical";
  status: "open" | "triaged" | "in_progress" | "resolved" | "closed" | "wont_fix";
  priority: number;
  stepsToReproduce?: string;
  expectedResult?: string;
  actualResult?: string;
  environment?: Record<string, string>;
  logs?: string;
  attachments?: Attachment[];
  tags?: string[];
  assignedTo?: Types.ObjectId;
  seenByAdmin?: boolean;
  comments?: Comment[];
  resolution?: {
    resolvedBy?: Types.ObjectId;
    resolutionNotes?: string;
    resolvedAt?: Date;
  };
  meta?: Record<string, string>;
  createdAt?: Date;
  updatedAt?: Date;
}

const AttachmentSchema = new Schema<Attachment>({ url: { type: String, required: true }, filename: String, contentType: String, sizeBytes: Number });

const BugReportSchema = new Schema<IBugReport>(
  {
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
  },
  { timestamps: true }
);

export default models.BugReport || model<IBugReport>("BugReport", BugReportSchema);

