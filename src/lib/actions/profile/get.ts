"use server";

import { api } from "@/services/api";

export async function getUserProfile() {
  try {
    const response = await api.get("profile/get", {
      isAuth: true,
    });
    return { isSuccess: true, data: response };
  } catch (error: any) {
    return { isSuccess: false, ...error };
  }
}
