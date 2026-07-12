"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaUser, FaEnvelope, FaLock, FaUserPlus } from "react-icons/fa";

export default function SignupForm({ onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (data.success) {
        // ✅ Cookie auto save হবে, localStorage দরকার নেই
        setSuccess("Account created successfully!");

        if (onSuccess) {
          setTimeout(() => onSuccess(), 500);
        } else {
          setTimeout(() => router.push("/"), 1000);
        }
      } else {
        setError(data.message || "Registration failed");
      }
    } catch (err) {
      console.error("Register error:", err);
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

      {/* Success Message */}
      {success && (
        <div className="bg-green-400 bg-opacity-10 border border-green-500 text-green-400 px-3 xs:px-4 py-2 xs:py-3 rounded-xl text-xs xs:text-sm flex items-center gap-2">
          <span>✅</span>
          {success}
        </div>
      )}

      {/* Name Input */}
      <div>
        <label className="block text-[#C0C0C0] mb-1 xs:mb-2 text-xs xs:text-sm font-medium">
          <FaUser className="inline mr-1 xs:mr-2 text-[#D4AF37]" size={10} />
          Full Name
        </label>
        <input
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2.5 xs:p-3.5 bg-[#242424] border border-[#333333] focus:border-[#D4AF37] rounded-xl text-xs xs:text-sm text-[#C0C0C0] placeholder-[#888888] outline-none transition-all duration-300"
          required
        />
      </div>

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
          placeholder="Min 6 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2.5 xs:p-3.5 bg-[#242424] border border-[#333333] focus:border-[#D4AF37] rounded-xl text-xs xs:text-sm text-[#C0C0C0] placeholder-[#888888] outline-none transition-all duration-300"
          required
          minLength={6}
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#D4AF37] text-[#0A0A0A] py-2.5 xs:py-3.5 rounded-xl hover:bg-[#F4D03F] transition-all duration-300 font-bold flex items-center justify-center gap-1 xs:gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[#D4AF37]/20 text-xs xs:text-sm"
      >
        <FaUserPlus size={12} />
        {loading ? "Creating account..." : "Sign Up"}
      </button>
    </form>
  );
}