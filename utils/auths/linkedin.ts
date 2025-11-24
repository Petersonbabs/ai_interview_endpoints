import axios from "axios";

interface LinkedInProfile {
  email?: string;
  firstName?: string;
  lastName?: string;
  picture?: string;
}

const LINKEDIN_CLIENT_ID = process.env.LINKEDIN_CLIENT_ID!;
const LINKEDIN_CLIENT_SECRET = process.env.LINKEDIN_CLIENT_SECRET!;
const REDIRECT_URI = process.env.LINKEDIN_REDIRECT_URI!;

export async function verifyLinkedInToken(code: string): Promise<LinkedInProfile> {
  // 1. Exchange authorization code for access token
  const tokenRes = await axios.default.post(
    "https://www.linkedin.com/oauth/v2/accessToken",
    new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: REDIRECT_URI,
      client_id: LINKEDIN_CLIENT_ID,
      client_secret: LINKEDIN_CLIENT_SECRET
    }),
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      }
    }
  );

  const accessToken = tokenRes.data.access_token;
  if (!accessToken) {
    throw new Error("Could not get access token from LinkedIn");
  }

  // 2. Fetch user’s basic profile
  // const profileRes = await axios.default.get(
  //   "https://api.linkedin.com/v2/me",
  //   {
  //     headers: {
  //       Authorization: `Bearer ${accessToken}`
  //     },
  //     params: {
  //       projection: "(id,localizedFirstName,localizedLastName,profilePicture(displayImage~:playableStreams))"
  //     }
  //   }
  // );

  // const emailRes = await axios.default.get(
  //   "https://api.linkedin.com/v2/emailAddress",
  //   {
  //     headers: {
  //       Authorization: `Bearer ${accessToken}`
  //     },
  //     params: {
  //       q: "members",
  //       projection: "(elements*(handle~))"
  //     }
  //   }
  // );

  // const firstName = profileRes.data.localizedFirstName;
  // const lastName = profileRes.data.localizedLastName;
  // const picture = profileRes.data.profilePicture
  //   ?.["displayImage~"]
  //   ?.elements?.[0]?.identifiers?.[0]?.identifier;

  // const email = emailRes.data.elements?.[0]?.["handle~"]?.emailAddress;

  return {
    email: "hoj@dev.com",
    firstName: "john",
    lastName: "doe",
    picture: "https://cleva.com"
  };
}
