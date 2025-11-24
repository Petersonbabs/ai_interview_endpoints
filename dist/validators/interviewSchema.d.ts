import * as z from "zod";
export declare const questionsSchema: z.ZodObject<{
    questions: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export declare const feedbackSchema: z.ZodObject<{
    summary: z.ZodString;
    hiring_likelihood_percent: z.ZodNumber;
    strengths: z.ZodArray<z.ZodString>;
    weaknesses: z.ZodArray<z.ZodString>;
    scores: z.ZodObject<{
        communication: z.ZodNullable<z.ZodNumber>;
        structure: z.ZodNullable<z.ZodNumber>;
        content: z.ZodNullable<z.ZodNumber>;
        problemSolving: z.ZodNullable<z.ZodNumber>;
        technicalAccuracy: z.ZodNullable<z.ZodNumber>;
        confidence: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>;
    score_justifications: z.ZodObject<{
        communication: z.ZodString;
        structure: z.ZodString;
        content: z.ZodString;
        problemSolving: z.ZodString;
        technicalAccuracy: z.ZodString;
        confidence: z.ZodString;
    }, z.core.$strip>;
    questions: z.ZodArray<z.ZodObject<{
        id: z.ZodUnion<readonly [z.ZodString, z.ZodNumber, z.ZodNull]>;
        question_text: z.ZodString;
        answer_summary: z.ZodString;
        question_score: z.ZodNullable<z.ZodNumber>;
        expected: z.ZodString;
        did_well: z.ZodArray<z.ZodString>;
        missed: z.ZodArray<z.ZodString>;
        ideal_answer: z.ZodString;
        evidence: z.ZodArray<z.ZodObject<{
            timestamp: z.ZodNullable<z.ZodString>;
            text: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    practice_plan: z.ZodObject<{
        short_term: z.ZodArray<z.ZodString>;
        medium_term: z.ZodArray<z.ZodString>;
        resources: z.ZodArray<z.ZodObject<{
            title: z.ZodString;
            type: z.ZodEnum<{
                video: "video";
                article: "article";
                book: "book";
                course: "course";
            }>;
            reason: z.ZodString;
            link: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    explanation_of_hiring_probability: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=interviewSchema.d.ts.map