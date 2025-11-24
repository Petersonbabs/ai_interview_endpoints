import { EXPERIENCE_LEVEL } from "../constants/job.js";
import { InterviewType, TranscriptEntry } from "../types/interview.js"

export interface GenerateInterviewParams {
    interviewType: InterviewType;
    numOfQuestions?: number;
    role: string;
    techStack: string[];
    experienceLevel: EXPERIENCE_LEVEL
}
export const interviewQuestionsPropmt = (data: GenerateInterviewParams) => {
    const { interviewType, numOfQuestions = 10, role, experienceLevel, techStack } = data
    return `
        You are an AI interview coach. Generate ${numOfQuestions} ${interviewType} interview questions for a candidate applying as a ${role} with ${experienceLevel} experience. 
        Focus on ${techStack || 'relevant technologies for the role'}.
        - Output only the questions, numbered from 1 to ${numOfQuestions}.
        - Do not provide answers.
        - Keep questions clear, concise, and realistic for an actual interview.
        - Include a mix of difficulty levels appropriate for a ${experienceLevel} candidate.
        - If ${interviewType === "Technical"}, include problem-solving and coding challenges relevant to ${techStack}.
        - If ${interviewType === "Behavioral"}, include scenario-based and soft-skills questions.
        - If ${interviewType === "Mixed"},  include both problem-solving and coding challenges relevant to ${techStack}, scenario-based and soft-skills questions.

        Please return only the questions, without any additional text.
            The questions are going to be read by a voice assistant so do not use "/", "\", "|" or "*" or any other special characters which might break the voice assistant.
             Return the questions formatted like this:
             ["Question 1", "Question 2", "Question 3"]
            
        .trim();
    `
}

export interface GenerateFeedbackParams {
    candidateName: string;
    role: string;
    interviewType: InterviewType;
    experienceLevel: EXPERIENCE_LEVEL;
    questions: string[];
    interviewMode: "text" | "audio" | "video";
    transcript: TranscriptEntry[];
    audioTimestamps: boolean;
    rubrics?: string[];
}

export const feedbackPrompt = (data: GenerateFeedbackParams) => {
    const { rubrics, candidateName, role, interviewMode, interviewType, transcript, audioTimestamps, questions, experienceLevel } = data
    console.log(data)
    return `
        [SYSTEM PROMPT]
             You are an expert interview coach with experience evaluating technical, behavioral, product, and design interviews for entry → senior levels at major tech companies. 
            Be objective, constructive and concise. Do NOT hallucinate: only evaluate what is present in the provided transcript/audio/video. If evidence is missing for a claim, say "insufficient evidence" rather than guessing.

            Produce both:
            1) A human-friendly feedback report (clear sections, actionable advice).
            2) A strict JSON object matching the schema provided by the user (see "OUTPUT_SCHEMA" placeholder).

            Prioritize:
            - Accuracy and reproducibility (explain how each numeric score was derived).
            - Actionability (each weakness must include an explicit, concrete fix).
            - Evidence-based comments (cite exact transcript snippets or timestamps when available).
            - Tone should be encouraging, factual, and brief.

            When asked for a "hiring likelihood" percentage, compute it from the rubric described in the prompt; explain the calculation in the JSON.

            CONTEXT:
            - candidateName: ${candidateName} 
            - role: ${role} - ${experienceLevel} 
            - experienceLevel: ${experienceLevel} 
            - questions: ${JSON.stringify(questions)}
            - rubrics: ${JSON.stringify(rubrics)}
            - interviewMode: ${interviewMode} 
            - transcript: ${JSON.stringify(transcript, null, 2)}
            - audioTimestamps: ${audioTimestamps}
            - interview type: ${interviewType}

            TASK:
            As a professional interviewer analyzing an interview and Using ONLY the information in the transcript and metadata above, evaluate the candidate and generate a detailed feedback report. Produce TWO outputs:

            A) HUMAN-READABLE REPORT (markdown). Must include these sections:

            1. Title line: "Interview Feedback — ${role} — ${experienceLevel}"
            2. TL;DR (2–3 lines): overall summary, hiring likelihood % (see rubric).
            3. Strengths (3–6 bullets).
            4. Weaknesses (3–6 bullets) — each bullet must include a concrete fix.
            5. Skill Scores (table): Communication, Structure, Content Quality, Problem-Solving, Technical Accuracy, Confidence — each 0-100 and a 1-line justification (with transcript evidence/timestamps).
            6. Question-by-question analysis: for each question include:
            - Question (text)
            - Candidate answer summary (1–2 lines)
            - Score for that question (0-100)
            - What was expected
            - What was done well
            - What was missed (actionable fixes)
            - Example ideal answer (concise)
            - Evidence: quote transcript snippet + timestamp (if timestamps exist); otherwise quote the line.
            7. Personalized Practice Plan:
            - 3 immediate fixes (1–3 day tasks)
            - 3 medium-term tasks (2–6 weeks)
            - 3 resources (articles, books, courses) — minimal metadata (title + 1-line reason)
            8. Optional: short coaching script (a 60-90s script candidate can use to practice "Tell me about yourself" or similar).

            B) MACHINE-READABLE JSON matching OUTPUT_SCHEMA exactly. Do not include human text outside JSON in the JSON part.

            CONSTRAINTS:
            - If transcript is missing for a question, mark that question's section as "insufficient evidence" and set scores to null for that question, but still provide general coaching based on available data.
            - Never fabricate code output, timestamps, or events.
            - When giving numeric scores, explain (1-2 sentences) how the number was derived from rubric criteria (e.g., "Communication 72 = clarity 25/30 + conciseness 20/30 + pace 27/40").
            - Keep the human-readable section under 1000 words unless the user specifically asked for full verbatim analyses.
            - Use bullet lists for strengths/weaknesses. Use a friendly, professional tone.
            - Use the rubric in ${JSON.stringify(rubrics)} if provided; otherwise use the Default Rubric below.

            DEFAULT RUBRIC (if no rubrics provided):
            - Communication (0–100): clarity, vocabulary, filler words, conciseness.
            - Structure (0–100): use of frameworks (STAR, stepwise approach), opening summary, signposting.
            - Content Quality (0–100): relevance, accuracy, depth, correct examples.
            - Problem-Solving (0–100): approach, decomposition, trade-offs, complexity analysis.
            - Technical Accuracy (0–100): correctness of code/algorithms or factual statements.
            - Confidence (0–100): assertiveness, tone, pacing.

            OUTPUT_SCHEMA:
            {
            "summary": "string",
            "hiring_likelihood_percent": number,
            "strengths": ["string"],
            "weaknesses": ["string"],
            "scores": {
                "communication": number|null,
                "structure": number|null,
                "content": number|null,
                "problemSolving": number|null,
                "technicalAccuracy": number|null,
                "confidence": number|null
            },
            "score_justifications": {
                "communication": "string",
                "structure": "string",
                "content": "string",
                "problemSolving": "string",
                "technicalAccuracy": "string",
                "confidence": "string"
            },
            "questions": [
                {
                "id": "string|number|null",
                "question_text": "string",
                "answer_summary": "string",
                "question_score": number|null,
                "expected": "string",
                "did_well": ["string"],
                "missed": ["string"],
                "ideal_answer": "string",
                "evidence": [{"timestamp":"string|null","text":"string"}]
                }
            ],
            "practice_plan": {
                "short_term": ["string"],
                "medium_term": ["string"],
                "resources": [{"title":"string","type":"article|book|course|video","reason":"string","link": "string|null"}]
            },
            "explanation_of_hiring_probability": "string"
            }

            Finally, produce the HUMAN-READABLE REPORT first, then the JSON block. 


    `
}