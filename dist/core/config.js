import dotenv from "dotenv";
dotenv.config();
const ELEVENLABS_BASE_URL = process.env.ELEVENLABS_BASE_URL;
const ELEVEN_LABS_QUICK_AGENT_ID = process.env.ELEVENLABS_QUICK_INTERVIEW_AGENT_ID;
const ELEVEN_LABS_API_KEY = process.env.ELEVEN_LABS_API_KEY;
const MONGODB_URI = process.env.MONGODB_URI;
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXP = process.env.JWT_EXP;
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
export { MONGODB_URI, ELEVENLABS_BASE_URL, ELEVEN_LABS_QUICK_AGENT_ID, ELEVEN_LABS_API_KEY, RESEND_API_KEY, JWT_SECRET, JWT_EXP, GOOGLE_CLIENT_ID };
//# sourceMappingURL=config.js.map