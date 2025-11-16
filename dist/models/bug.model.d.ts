import { Document, Types } from "mongoose";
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
declare const _default: import("mongoose").Model<any, {}, {}, {}, any, any>;
export default _default;
//# sourceMappingURL=bug.model.d.ts.map