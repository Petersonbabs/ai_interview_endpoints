import { createGoogleGenerativeAI } from "@ai-sdk/google";
const googleAi = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_GENERATIVE_API_KEY
});
export default googleAi;
//# sourceMappingURL=gemini.js.map