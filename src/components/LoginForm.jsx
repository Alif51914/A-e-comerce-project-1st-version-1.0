"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaEnvelope, FaLock, FaSignInAlt } from "react-icons/fa";

export default function LoginForm({ onSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.success) {
        // ✅ Cookie auto save হবে, localStorage দরকার নেই
        if (onSuccess) {
          onSuccess();
        } else if (data.user?.role === "admin") {
          router.push("/admin");
        } else {
          router.push("/");
        }
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-3 xs:space-y-5" onSubmit={handleSubmit}>
      {/* Error Message */}
      {error && (
        <div className="bg-red-400 bg-opacity-10 border border-red-500 text-red-400 px-3 xs:px-4 py-2 xs:py-3 rounded-xl text-xs xs:text-sm flex items-center gap-2">
          <span>⚠️</span>
          {error}
        </div>
      )}

      {/* Email Input */}
      <div>
        <label className="block text-[#C0C0C0] mb-1 xs:mb-2 text-xs xs:text-sm font-medium">
          <FaEnvelope className="inline mr-1 xs:mr-2 text-[#D4AF37]" size={10} />
          Email
        </label>
        <input
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2.5 xs:p-3.5 bg-[#242424] border border-[#333333] focus:border-[#D4AF37] rounded-xl text-xs xs:text-sm text-[#C0C0C0] placeholder-[#888888] outline-none transition-all duration-300"
          required
        />
      </div>

      {/* Password Input */}
      <div>
        <label className="block text-[#C0C0C0] mb-1 xs:mb-2 text-xs xs:text-sm font-medium">
          <FaLock className="inline mr-1 xs:mr-2 text-[#D4AF37]" size={10} />
          Password
        </label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2.5 xs:p-3.5 bg-[#242424] border border-[#333333] focus:border-[#D4AF37] rounded-xl text-xs xs:text-sm text-[#C0C0C0] placeholder-[#888888] outline-none transition-all duration-300"
          required
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#D4AF37] text-[#0A0A0A] py-2.5 xs:py-3.5 rounded-xl hover:bg-[#F4D03F] transition-all duration-300 font-bold flex items-center justify-center gap-1 xs:gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[#D4AF37]/20 text-xs xs:text-sm"
      >
        <FaSignInAlt size={12} />
        {loading ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}