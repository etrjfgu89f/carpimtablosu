import { jwtDecode } from "jwt-decode";
import type { User } from "@workspace/api-client-react";

export const TOKEN_KEY = "lexorpanel_token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function getUserFromToken(): User | null {
  const token = getToken();
  if (!token) return null;
  try {
    const decoded = jwtDecode<{ user: User }>(token);
    return decoded.user || null;
  } catch (error) {
    console.error("Failed to decode token", error);
    return null;
  }
}

export function getAuthHeaders(): HeadersInit {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}
