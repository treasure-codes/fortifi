"use client";

export const DEMO_USER_ID = "user_marcus_001";

export function useUserId(): string {
  if (typeof window === "undefined") return DEMO_USER_ID;
  return (
    localStorage.getItem("fortifi_user_id") || DEMO_USER_ID
  );
}
