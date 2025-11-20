import mongoose from "mongoose";
import { GENDER } from "../types/index.js";
import { EXPERIENCE_LEVEL, JOB_TYPE } from "../constants/job.js";
import { SUBSCRIPTION_PLANS, USER_ACTIONS } from "../constants/actions.js";
import { compare, genSalt, hash } from "bcryptjs";
<<<<<<< HEAD
import { verifyGoogleToken } from "../utils/auths/Google";
import { verifyLinkedInToken } from "../utils/auths/linkedin";
=======
import { verifyGoogleToken } from "../utils/auths/Google.js";
import { verifyLinkedInToken } from "../utils/auths/linkedin.js";
const careerGoals = [{
        id: 'first-job',
        label: 'Landing my first job'
    }, {
        id: 'switching',
        label: 'Switching roles or industries'
    }, {
        id: 'improving',
        label: 'Improving interview skills'
    }, {
        id: 'advancing',
        label: 'Advancing in my career'
    }];
const roles = [{
        id: 'software-engineer',
        label: 'Software Engineer'
    }, {
        id: 'product-manager',
        label: 'Product Manager'
    }, {
        id: 'data-scientist',
        label: 'Data Scientist'
    }, {
        id: 'ux-designer',
        label: 'UX Designer'
    }, {
        id: 'marketing',
        label: 'Marketing Manager'
    }, {
        id: 'sales',
        label: 'Sales Representative'
    }];
const experiences = [{
        id: 'entry',
        label: 'Entry level (0-2 years)'
    }, {
        id: 'mid',
        label: 'Mid level (3-5 years)'
    }, {
        id: 'senior',
        label: 'Senior level (5+ years)'
    }];
>>>>>>> 91a449110afa235d65ab14842d8f98a7932e29c0
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, select: false }, // select:false hides it by default
    profilePic: String,
    resume: { type: Boolean, default: false },
    profession: { type: String, required: false },
    targetRole: { type: String, required: false },
    careerGoal: { type: String, enum: ["first-job", "switching", "improving", "advancing"], required: false },
    phoneNumber: { type: String, required: false },
    linkedinUrl: { type: String, required: false },
    country: { type: String, required: false },
    experienceLevel: {
        type: String,
        enum: Object.values(EXPERIENCE_LEVEL),
    },
    jobType: {
        type: String,
        enum: Object.values(JOB_TYPE),
    },
    techStack: { type: [String], default: [] },
    gender: {
        type: String,
        enum: Object.values(GENDER),
    },
    interviewsTaken: { type: Number, default: 0 },
    freeInterviewLimit: { type: Number, default: 3 },
    subscription: {
        isActive: { type: Boolean, default: false },
        plan: { type: String, enum: SUBSCRIPTION_PLANS, default: SUBSCRIPTION_PLANS.FREE },
        activatedAt: { type: Date },
        expiresAt: { type: Date },
        allowedActions: { type: [String], default: [...Object.values(USER_ACTIONS)] },
        actionsLimitation: {
            type: [
                { string: String, limit: Number }
            ]
        }
    },
    signedWithThirdParty: Boolean,
    provider: { type: String, enum: ["google", "linkedin"] },
    role: { type: String, enum: ["user", "admin"], default: "user" }
}, { timestamps: true });
userSchema.pre("save", async function (next) {
    if (this.password && this.isModified("password")) {
        const salt = await genSalt(10);
        const hashPass = await hash(this.password, salt);
        this.password = hashPass;
    }
    return next();
});
userSchema.static("findByCredentials", async function (loginId, password, provider, providerToken) {
    let user;
    // --- Email & Password Login ---
    if (!provider) {
        user = await this.findOne({ email: loginId }).select("+password");
        if (!user)
            throw new Error("Invalid email or password");
        if (!user.password)
            throw new Error("Password missing — use social login instead");
        const isMatch = await compare(password, user.password);
        if (!isMatch)
            throw new Error("Incorrect password");
        const { password: _, ...userWithoutPass } = user.toObject();
        return userWithoutPass;
    }
    // --- Google / LinkedIn Login ---
    let profile = {};
    if (provider === "google") {
        profile = await verifyGoogleToken(providerToken);
    }
    else if (provider === "linkedin") {
        profile = await verifyLinkedInToken(providerToken);
    }
    if (!profile.email)
        throw new Error(`Unable to verify ${provider} token`);
    user = await this.findOne({ email: profile.email });
    if (!user) {
        user = await this.create({
            name: profile.name,
            email: profile.email,
            signedWithThirdParty: true,
            provider,
            role: "user",
        });
    }
    return user.toObject();
});
export default mongoose.model("users", userSchema);
//# sourceMappingURL=user.model.js.map