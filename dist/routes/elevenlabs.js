import express from "express";
import { fetchConversationToken, getSignedUrl } from "../controllers/elevenlabs.js";
const router = express.Router();
router.route("/conversation-token").get(fetchConversationToken);
router.route("/conversation-signed-url").get(getSignedUrl);
export default router;
//# sourceMappingURL=elevenlabs.js.map