import { Types } from "mongoose";
export type SubscriptionPlansType = "FREE" | "PRO";
export interface ISubscription {
    user: Types.ObjectId;
    plan: SubscriptionPlansType;
    activatedAt: Date;
    expiresAt: Date;
    allowedActions: string[];
    features: {
        feature: string;
        available: boolean;
    }[];
    actionsLimitation?: {
        string: string;
        limit: number;
    }[];
}
//# sourceMappingURL=subscription.d.ts.map