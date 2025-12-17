import { create } from "zustand";
import api from "../api/api";
import socket from "../utils/socket.js";

const useAuthStore = create((set, get) => ({
  user: null,
  loading: true,

  checkAuth: async () => {
    set({ loading: true });

    try {
      const res = await api.get("/auth/profile");

      set({ user: res.data, loading: false });

      localStorage.setItem(
        "token",
        document.cookie.split("token=")[1]?.split(";")[0] || ""
      );

      // Socket join (when user logs in again)
      if (res.data?._id) {
        socket.emit("join", res.data._id);
      }
    } catch (err) {
      set({ user: null, loading: false });
      localStorage.removeItem("token");
    }
  },

  setAuth: (user, token) => {
    set({ user, loading: false });
    localStorage.setItem("token", token);

    // Socket join (when user just logged in)
    if (user?._id) {
      socket.emit("join", user._id);
    }
  },

  logout: async () => {
    try {
      await api.post("/auth/logout");
    } catch (e) {
      // ignore
    }
    set({ user: null });
    localStorage.removeItem("token");

    // Leave socket room
    socket.emit("logout");
  }
}));

export default useAuthStore;
