// src/pages/agents/BecomeAgent.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { API_ROUTE } from "../../ApisConf/api_config";
import { FaUserTie, FaCheck, FaExclamationTriangle } from "react-icons/fa";

export default function BecomeAgent() {
  const navigate = useNavigate();
  const [config, setConfig] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [needsVerification, setNeedsVerification] = useState(false);
  const [email, setEmail] = useState("");

  // Load public config + verification status in parallel
  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    axios
      .get(`${API_ROUTE}/agents/config/`)
      .then((r) => setConfig(r.data))
      .catch(() => {});

    if (token) {
      axios
        .get(`${API_ROUTE}/verification-status/`, {
          headers: { Authorization: `Token ${token}` },
        })
        .then((r) => {
          setNeedsVerification(!r.data.is_email_verified);
          setEmail(r.data.email);
        })
        .catch(() => {});
    }
  }, []);

  const submit = async () => {
    const token = localStorage.getItem("auth_token");
    if (!token) {
      toast.error("Please sign in first.");
      setTimeout(() => navigate("/signin"), 1000);
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(
        `${API_ROUTE}/agents/become/`,
        {},
        { headers: { Authorization: `Token ${token}` } }
      );
      toast.success("🎉 You're now an agent!");
      setTimeout(() => navigate("/Userdasboard"), 900);
    } catch (e) {
      const data = e?.response?.data || {};

      // ⭐ The important bit — flip the UI into "verify" mode
      if (data.requires_verification) {
        setNeedsVerification(true);
        toast.info(
          "Verify your email first — we sent you a 6-digit code.",
          { autoClose: 4000 }
        );
        return;
      }

      toast.error(data.error || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  // ──────────────────────────────────────────────────────────────
  // If not verified yet, show a verify-first screen with buttons
  // ──────────────────────────────────────────────────────────────
  if (needsVerification) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-500 to-orange-400 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 text-center">
          <div className="text-6xl mb-4">
            <FaExclamationTriangle className="inline text-yellow-500" />
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 mb-2">
            Verify your email first
          </h1>
          <p className="text-gray-600 mb-6 text-sm">
            We need to confirm{" "}
            <strong className="text-gray-800">{email || "your email"}</strong>{" "}
            before you can become an agent. This protects you and other users.
          </p>

          <button
            onClick={() => navigate("/verify-email")}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-xl font-bold text-lg mb-3"
          >
            Verify Email Now
          </button>

          <button
            onClick={() => navigate("/Userdasboard")}
            className="w-full text-sm text-gray-500 hover:underline"
          >
            Back to dashboard
          </button>
        </div>
        <ToastContainer />
      </div>
    );
  }

  // ──────────────────────────────────────────────────────────────
  // Normal "become an agent" pitch
  // ──────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 to-orange-400 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 text-center">
        <div className="text-6xl mb-4">🤝</div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
          Become an Agent
        </h1>
        <p className="text-gray-600 mb-6">
          Earn{" "}
          <strong className="text-orange-600">
            ₦{Number(config?.per_referral_reward ?? 100).toLocaleString()}
          </strong>{" "}
          for every friend who signs up with your link and verifies their email.
        </p>
        <ul className="text-left text-sm text-gray-700 space-y-2 mb-6">
          <li className="flex gap-2">
            <FaCheck className="text-green-500 mt-1" /> Free to join — no fees
          </li>
          <li className="flex gap-2">
            <FaCheck className="text-green-500 mt-1" /> Paid instantly on each
            qualified referral
          </li>
          <li className="flex gap-2">
            <FaCheck className="text-green-500 mt-1" /> Withdraw anytime from
            your wallet
          </li>
        </ul>
        <button
          onClick={submit}
          disabled={submitting || !config?.is_program_active}
          className="w-full bg-orange-600 hover:bg-orange-700 disabled:opacity-50 text-white py-3 rounded-xl font-bold text-lg"
        >
          <FaUserTie className="inline mr-2" />
          {submitting ? "Upgrading..." : "Become an Agent"}
        </button>
        <button
          onClick={() => navigate(-1)}
          className="mt-3 text-sm text-gray-500 hover:underline"
        >
          Maybe later
        </button>
      </div>
      <ToastContainer />
    </div>
  );
}