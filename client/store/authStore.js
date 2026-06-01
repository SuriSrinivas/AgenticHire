"use client";

import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  setSession(session) {
    if (typeof window !== "undefined") localStorage.setItem("token", session.token);
    set({ user: session.user, token: session.token });
  },
  logout() {
    if (typeof window !== "undefined") localStorage.removeItem("token");
    set({ user: null, token: null });
  }
}));
