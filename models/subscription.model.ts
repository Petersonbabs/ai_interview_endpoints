import mongoose from "mongoose";
import { ISubscription } from "../types/subscription.js";
import { SUBSCRIPTION_PLANS } from "../constants/actions.js";

const subscriptionSchema = new mongoose.Schema<ISubscription>({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true },
    plan: { type: String, enum: SUBSCRIPTION_PLANS, required: true },
    activatedAt: { type: Date, required: true },
    expiresAt: { type: Date, required: true },
    allowedActions: { type: [String], required: true },
    features: {
        type: [
            { feature: String, available: Boolean }
        ],
        required: true
    },
    actionsLimitation: {
        type: [
            { string: String, limit: Number }
        ]
    }   
}, { timestamps: true });