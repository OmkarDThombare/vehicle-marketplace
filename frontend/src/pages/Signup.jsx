import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/api";
import useAuthStore from "../context/useAuthStore";
import { Eye, EyeOff } from "lucide-react";

export default function Signup() {
  const navigate = useNavigate();
  const { setAuth, setUser, setToken } = useAuthStore();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/signup", form, { withCredentials: true });

      if (typeof setAuth === "function") {
        setAuth(res.data.user, res.data.token || "");
      } else {
        if (typeof setUser === "function") setUser(res.data.user);
        if (typeof setToken === "function") setToken(res.data.token || "");
      }

      toast.success("Signup successful!");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-lg bg-black/70 backdrop-blur-sm border border-white/6 rounded-2xl p-8 shadow-lg text-[#ebeff2]">
        <h2 className="text-2xl font-extrabold mb-2 text-white">Create your account</h2>
        <p className="text-sm text-gray-300 mb-6">Join WheelExchange and start listing or discovering vehicles.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div className="relative">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="peer w-full bg-transparent border border-white/10 rounded-lg px-4 pt-5 pb-3 outline-none placeholder-transparent text-[#ebeff2]"
              placeholder="Full name"
              autoComplete="name"
            />
            <label className="absolute left-4 top-2 text-xs text-gray-300 transition-all peer-placeholder-shown:top-3 peer-focus:top-2 peer-focus:text-xs">
              Full name
            </label>
          </div>

          {/* Email */}
          <div className="relative">
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="peer w-full bg-transparent border border-white/10 rounded-lg px-4 pt-5 pb-3 outline-none placeholder-transparent text-[#ebeff2]"
              placeholder="Email"
              autoComplete="email"
            />
            <label className="absolute left-4 top-2 text-xs text-gray-300 transition-all peer-placeholder-shown:top-3 peer-focus:top-2 peer-focus:text-xs">
              Email
            </label>
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type={showPwd ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              className="peer w-full bg-transparent border border-white/10 rounded-lg px-4 pt-5 pb-3 pr-12 outline-none placeholder-transparent text-[#ebeff2]"
              placeholder="Password"
              autoComplete="new-password"
            />
            <label className="absolute left-4 top-2 text-xs text-gray-300 transition-all peer-placeholder-shown:top-3 peer-focus:top-2 peer-focus:text-xs">
              Password
            </label>

            <button
              type="button"
              onClick={() => setShowPwd((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300"
              aria-label={showPwd ? "Hide password" : "Show password"}
            >
              {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-gray-800 text-white font-semibold shadow transition disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create account"}
          </button>
        </form>

        <p className="mt-4 text-sm text-gray-400">
          Already have an account?{" "}
          <span className="text-blue-300 cursor-pointer" onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
