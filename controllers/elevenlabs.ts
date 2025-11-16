import { Request, Response } from "express";
import { ELEVENLABS_BASE_URL, ELEVEN_LABS_API_KEY } from "../core/config.js"

export const fetchConversationToken = async (req: Request, res: Response) => {
    try {
        const { agentId } = req.query;
        if (!agentId) {
            return res.status(400).send("agentId is required");
        }
        const response = await fetch(`${ELEVENLABS_BASE_URL}/convai/conversation/token?agent_id=${agentId}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "xi-api-key": ELEVEN_LABS_API_KEY || "",
            },
        });
        if (!response.ok) {
            return res.status(500).json({ message: response || "Failed to get conversation token" });
        }
        const data = await response.json();
        res.send(data.token);
    }
    catch (error) {
        console.error("Failed to fetch conversation token:", error);
        throw error;
    }
};

export const getSignedUrl = async (req: Request, res: Response) => {
    try {
        const { agentId } = req.query;
        if (!agentId) {
            return res.status(400).send("agentId is required");
        }
        const response = await fetch(`${ELEVENLABS_BASE_URL}/convai/conversation/get-signed-url?agent_id=${agentId}`, {
            headers: {
                "Content-Type": "application/json",
                "xi-api-key": ELEVEN_LABS_API_KEY || "",
            },
        });
        if (!response.ok) {
            return res.status(500).json({ message: response || "Failed to get conversation token" });
        }
        const data = await response.json();
        res.send(data.signed_url);
    } catch (error: any) {
        console.log(error)
        res.status(500).json({ message: error.message || "Failed to get signed URL" });
    }
}