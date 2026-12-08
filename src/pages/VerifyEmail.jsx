// src/pages/VerifyEmail.jsx
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { API_ROUTE } from "../ApisConf/api_config";

export default function VerifyEmail() {
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);   // seconds until resend allowed
  const [attemptsLeft, setAttemptsLeft] = useState(null);
  const inputsRef = useRef([]);
  const navigate = useNavigate();

  const token = localStorage.getItem("auth_token");
  const email = JSON.parse(localStorage.getItem("user_data") || "{}").email || "";

  // Kick the user back if not authenticated
  useEffect(() => {
    if (!token) {
      toast.info("Please sign in first.");
      setTimeout(() => navigate("/SignIn"), 1000);
    }
  }, [token, navigate]);

  // Cooldown ticker
  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  // Code-input handling
  const handleDigit = (idx, value) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...digits];
    next[idx] = value;
    setDigits(next);
    if (value && idx < 5) inputsRef.current[idx + 1]?.focus();
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!text) return;
    const next = ["", "", "", "", "", ""];
    for (let i = 0; i < text.length; i++) next[i] = text[i];
    setDigits(next);
    e.preventDefault();
    inputsRef.current[Math.min(text.length, 5)]?.focus();
  };

  const codeString = digits.join("");

  const submit = async (e) => {
    e?.preventDefault();
    if (codeString.length !== 6 || loading) return;

    setLoading(true);
    try {
      await axios.post(
        `${API_ROUTE}verify-email/`,
        { code: codeString },
        { headers: { Authorization: `Token ${token}` } }
      );
      toast.success("Email verified! Welcome to e-Hangout 🎉");
      setTimeout(() => navigate("/"), 1200);
    } catch (err) {
      const data = err.response?.data || {};
      toast.error(data.error || "Verification failed.");
      if (data.attempts_left != null) setAttemptsLeft(data.attempts_left);
      if (err.response?.status === 429) {
        toast.info("Request a fresh code to keep going.", { autoClose: 5000 });
      }
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    if (resending || cooldown > 0) return;
    setResending(true);
    try {
      await axios.post(
        `${API_ROUTE}verify-email/send/`,
        {},
        { headers: { Authorization: `Token ${token}` } }
      );
      toast.success("Fresh code sent to your email.");
      setCooldown(60);
      setDigits(["", "", "", "", "", ""]);
      setAttemptsLeft(null);
      inputsRef.current[0]?.focus();
    } catch (err) {
      toast.error(err.response?.data?.error || "Could not resend.");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#dee3ed] p-4">
      <div className="bg-white max-w-md w-full rounded-2xl shadow-xl p-8">
        <div className="text-center mb-6">
          <div className="text-5xl mb-2">✉️</div>
          <h1 className="text-2xl font-extrabold text-gray-900">Verify your email</h1>
          <p className="text-gray-600 text-sm mt-1">
            We sent a 6-digit code to{" "}
            <span className="font-semibold text-gray-800">{email || "your email"}</span>.
          </p>
        </div>

        <form onSubmit={submit}>
          <div className="flex justify-between gap-2 mb-6" onPaste={handlePaste}>
            {digits.map((d, i) => (
              <input
                key={i}
                ref={(el) => (inputsRef.current[i] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={d}
                onChange={(e) => handleDigit(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className="w-12 h-14 text-center text-2xl font-bold border-2 rounded-lg focus:outline-none focus:border-orange-500"
              />
            ))}
          </div>

          {attemptsLeft != null && attemptsLeft <= 3 && (
            <p className="text-red-500 text-sm text-center mb-3">
              {attemptsLeft} attempt{attemptsLeft === 1 ? "" : "s"} left
            </p>
          )}

          <button
            type="submit"
            disabled={loading || codeString.length !== 6}
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white py-3 rounded-lg font-bold transition"
          >
            {loading ? "Verifying..." : "Verify Email"}
          </button>
        </form>

        <div className="text-center mt-5 text-sm text-gray-600">
          Didn't get the code?{" "}
          <button
            onClick={resend}
            disabled={resending || cooldown > 0}
            className="text-orange-600 font-semibold hover:underline disabled:opacity-50"
          >
            {cooldown > 0 ? `Resend in ${cooldown}s` : resending ? "Sending…" : "Resend"}
          </button>
        </div>

        <p
          onClick={() => navigate("/")}
          className="text-center text-xs text-gray-500 mt-6 cursor-pointer hover:underline"
        >
          Skip for now
        </p>
      </div>

      <ToastContainer />
    </div>
  );
}