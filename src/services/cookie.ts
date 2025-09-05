"use server";

import { cookies } from "next/headers";
import { revalidatePath as nextRevalidatePath } from "next/cache";

export const setCookie = async (name: string, value: string) => {
  const cookie = (await cookies()).set(name, value);
  return cookie;
};

export const getCookies = async (names: string[]) => {
  const store = await cookies();
  return names.map((item) => store.get(item)?.value ?? "");
};

export const revalidatePath = async (path: string) => nextRevalidatePath(path);

export const deleteCookie = async (name: string) => {
  (await cookies()).delete(name);
};
