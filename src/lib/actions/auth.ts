"use server";

import { api } from "../../services/api";
import { setCookie } from "../../services/cookie";
import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export async function userLogin(data: { email: string }) {
  try {
    const response = await api.post("auth/login/otp", { params: data });
    return { isSuccess: true, data: response };
  } catch (error: any) {
    return { isSuccess: false, ...error };
  }
}

export async function userVerify(data: { id: string; otp: string }) {
  try {
    const response = await api.post("auth/login/verify", { params: data });

    if (!!response?.accessToken && !!response?.refreshToken) {
      const { user } = await fetch(`${process.env.BACKEND_API_URL}/profile/get`, {
        method: "Get",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${response?.accessToken}`,
        },
      }).then((res) => res.json());

      if (!user.FirstName || !user.Email) {
        return { isSuccess: true, data: user, registerCompleted: false };
      }

      await setCookie("userAccessToken", response?.accessToken);
      await setCookie("userRefreshToken", response?.refreshToken);

      if (!user.isActive) {
        return { isSuccess: true, data: user, active: false };
      }
      return { isSuccess: true, data: user };
    }
    return { isSuccess: true, data: response };
  } catch (error: any) {
    return { isSuccess: false, ...error };
  }
}

export async function verifyGoogleToken(idToken: string) {
  try {
    const ticket = await client.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();

    if (!payload?.email) {
      throw new Error("Invalid token payload.");
    }

    // You would typically find or create a user in your database here
    const userId = payload.sub; // Or a custom ID from your database
    const userEmail = payload.email;

    // Create your own session token (e.g., a JWT)
    // This is a simplified example; use a proper library like jsonwebtoken
    const appSessionToken = `${userId}:${userEmail}`;

    // Set a custom cookie with your session token
    await setCookie("appSessionToken", appSessionToken);

    return { success: true };
  } catch (error) {
    console.error("Token verification failed:", error);
    return { success: false, error: "Authentication failed." };
  }
}
