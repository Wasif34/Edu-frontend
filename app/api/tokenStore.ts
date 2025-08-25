import type { get } from "http";

let accessToken: string | null = null;
let role: "admin" | "student" | "teacher" | null = null;
let userId: string | null = null;
let email: string | null = null;

export const tokenStore = {
  get() {
    return {
      accessToken,
      role,
      userId,
      email,
    };
  },
  getAccessToken() {
    return accessToken;
  },
  getUser() {
    return {
      role,
      userId,
      email,
    };
  },
  set(
    token: string | null,
    userRole?: "admin" | "student" | "teacher",
    id?: string,
    userEmail?: string
  ) {
    role = userRole || null;
    userId = id || null;
    email = userEmail || null;
    accessToken = token;
  },
  clear() {
    accessToken = null;
    role = null;
    userId = null;
    email = null;
  },
};
