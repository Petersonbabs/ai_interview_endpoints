export const SUBSCRIPTION_PLANS = {
    FREE: "FREE",
    PRO: "PRO"
};
export const SUBSCRIBER_ACTIONS = {
    // take interview
    TAKE_INTERVIEW: "TAKE_INTERVIEW",
    FETCH_INTERVIEWS: "FETCH_INTERVIEWS",
    FETCH_SINGLE_INTERVIEW: "FETCH_SINGLE_INTERVIEW",
    UPDATE_INTERVIEW: "UPDATE_INTERVIEW",
    DELETE_INTERVIEW: "DELETE_INTERVIEW",
    FETCH_INTERVIEW_TRANSCRIPT: "FETCH_INTERVIEW_TRANSCRIPT",
    FETCH_INTERVIEW_PROGRESS: "FETCH_INTERVIEW_PROGRESS",
    // Interview Feedback
    FETCH_INTERVIEW_FEEDBACK: "FETCH_INTERVIEW_FEEDBACK",
    FETCH_INTERVIEW_FEEDBACK_RESOURCES: "FETCH_INTERVIEW_FEEDBACK_RESOURCES",
    DOWNLOAD_INTERVIEW_FEEDBACK_PDF: "DOWNLOAD_INTERVIEW_FEEDBACK_PDF",
    FETCH_INTERVIEW_FEEDBACK_BASED_ON_QUESTION: "FETCH_INTERVIEW_FEEDBACK_BASED_ON_QUESTION",
    FETCH_SUBSCRIPTION_STATUS: "FETCH_SUBSCRIPTION_STATUS",
    FETCH_SUBSCRIPTION_INVOICES: "FETCH_SUBSCRIPTION_INVOICES",
    FETCH_PAYMENT_HISTORY: "FETCH_PAYMENT_HISTORY",
};
export const USER_ACTIONS = {
    // take interview
    TAKE_INTERVIEW: "TAKE_INTERVIEW",
    FETCH_INTERVIEWS: "FETCH_INTERVIEWS",
    FETCH_SINGLE_INTERVIEW: "FETCH_SINGLE_INTERVIEW",
    UPDATE_INTERVIEW: "UPDATE_INTERVIEW",
    DELETE_INTERVIEW: "DELETE_INTERVIEW",
    FETCH_INERTIVEW_COURSES: "FETCH_INERTIVEW_COURSES",
    FETCH_COURSE_DETAILS: "FETCH_COURSE_DETAILS",
    FETCH_INTERVIEW_LEARNINGS: "FETCH_INTERVIEW_LEARNINGS",
    FETCH_INTERVIEW_LEADERBOARD: "FETCH_INTERVIEW_LEADERBOARD",
    FETCH_SUBSCRIPTON_PLANS: "FETCH_SUBSCRIPTION_PLANS",
    ACTIVATE_SUBSCRIPTION: "ACTIVATE_SUBSCRIPTION",
    REPORT_BUG: "REPORT_BUG",
    SUGGEST_FEATURE: "SUGGEST_FEATURE",
    CREATE_REVIEW: "CREATE_REVIEW",
    FETCH_REVIEWS: "FETCH_REVIEWS",
    FETCH_REVIEW_STATS: "FETCH_REVIEW_STATS",
    FETCH_FAQ: "FETCH_FAQ",
};
export const SUBSCRIPTION_AMOUNTS = {
    PRO: 29, // $29 for Pro plan
    PREMIUM: 49 // $49 for Premium plan
};
export const SUBSCRIBER_TOKENS = {
    FREE: 150,
    PRO: 750
};
export const SUBSCRIPTION_FEATURES = {
    FREE: [
        { feature: "Access to basic interview questions", available: true },
        { feature: "Limited interview feedback", available: false },
        { feature: "Basic analytics and progress tracking", available: false },
    ],
    PRO: [
        { feature: "Take Ai-mock interviews", available: true },
        { feature: "Comprehensive feedback reports", available: true },
        { feature: "Advanced analytics and progress tracking", available: true },
        { feature: "Priority customer support", available: true },
        { feature: "Progress tracking", available: true },
        { feature: "Downloadable reports", available: true },
        { feature: "Performance analytics", available: true },
    ]
};
//# sourceMappingURL=actions.js.map