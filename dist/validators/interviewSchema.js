import * as z from "zod";
export const questionsSchema = z.object({
    questions: z.array(z.string())
});
// export const feedbackSchema = z.object({
//    summary: z.string().min(1, "Summary is required"),
//    hiring_likelihood_percent: z.number(),
//    strengths: z.array(z.string()),
//    weeknesses: z.array(z.string()),
//    scores: {
//       communication: z.number(),
//       structure: z.number(),
//       content: z.string(),
//       problemSolving: z.string()
//    }
// })
export const feedbackSchema = z.object({
    summary: z.string(),
    hiring_likelihood_percent: z.number().min(0).max(100),
    strengths: z.array(z.string()),
    weaknesses: z.array(z.string()),
    scores: z.object({
        communication: z.number().nullable(),
        structure: z.number().nullable(),
        content: z.number().nullable(),
        problemSolving: z.number().nullable(),
        technicalAccuracy: z.number().nullable(),
        confidence: z.number().nullable(),
    }),
    score_justifications: z.object({
        communication: z.string(),
        structure: z.string(),
        content: z.string(),
        problemSolving: z.string(),
        technicalAccuracy: z.string(),
        confidence: z.string(),
    }),
    questions: z.array(z.object({
        id: z.union([z.string(), z.number(), z.null()]),
        question_text: z.string(),
        answer_summary: z.string(),
        question_score: z.number().nullable(),
        expected: z.string(),
        did_well: z.array(z.string()),
        missed: z.array(z.string()),
        ideal_answer: z.string(),
        evidence: z.array(z.object({ timestamp: z.string().nullable(), text: z.string() })),
    })),
    practice_plan: z.object({
        short_term: z.array(z.string()),
        medium_term: z.array(z.string()),
        resources: z.array(z.object({
            title: z.string(),
            type: z.enum(["article", "book", "course", "video"]),
            reason: z.string(),
            link: z.string().nullable(),
        })),
    }),
    explanation_of_hiring_probability: z.string(),
});
//# sourceMappingURL=interviewSchema.js.map