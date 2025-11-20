import { OAuth2Client } from "google-auth-library";
import { GOOGLE_CLIENT_ID } from "../../core/config.js";
const client = new OAuth2Client(GOOGLE_CLIENT_ID);
export const verifyGoogleToken = async (token) => {
    const ticket = await client.verifyIdToken({
        idToken: token,
        audience: GOOGLE_CLIENT_ID
    });
    const payload = ticket.getPayload();
    return {
        email: payload?.email,
        name: `${payload?.given_name} ${payload?.family_name}`,
        profilePic: payload?.picture
    };
};
//# sourceMappingURL=Google.js.map