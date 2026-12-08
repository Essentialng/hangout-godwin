// src/pages/AuthForm.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import { API_ROUTE } from "../../ApisConf/api_config";

/* ------------------------------------------------------------------ */
/* Helper: persist login session (used by both login and signup)      */
/* ------------------------------------------------------------------ */
function persistSession(token, user) {
  localStorage.setItem("auth_token", token);
  localStorage.setItem("user_id", user.id);
  localStorage.setItem(
    "user_data",
    JSON.stringify({
      token,
      id: user.id,
      email: user.email,
      first_name: user.first_name,
      last_name: user.last_name,
    })
  );
}

export default function AuthForm() {
  const [searchParams] = useSearchParams();

  /* ---------------------------------------------------------------- */
  /* Referral code — capture ONCE on first render                     */
  /* ---------------------------------------------------------------- */
  const [refCode] = useState(() => {
    const raw = searchParams.get("ref");
    return raw ? raw.trim().toUpperCase() : "";
  });

  /* If a ref code is present, default to Register mode.             */
  const [isLogin, setIsLogin] = useState(() => !refCode);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [forgotPassword, setForgotPassword] = useState(false);

  const navigate = useNavigate();

  /* ---------------------------------------------------------------- */
  /* Change handler                                                   */
  /* ---------------------------------------------------------------- */
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  /* ---------------------------------------------------------------- */
  /* External auth mirror (Essential Auth) — non-blocking             */
  /* ---------------------------------------------------------------- */
  const registerWithEssentialAuth = async () => {
    try {
      await axios.post(
        "https://auth.edirect.ng/api/register",
        {
          first_name: formData.first_name,
          last_name: formData.last_name,
          email: formData.email,
          password: formData.password,
        },
        { headers: { "Content-Type": "application/json" } }
      );
    } catch (err) {
      // Non-fatal — do not block the user
      console.warn("Essential Auth registration failed:", err?.message);
    }
  };

  /* ---------------------------------------------------------------- */
  /* Submit                                                           */
  /* ---------------------------------------------------------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    let url, payload;

    if (forgotPassword) {
      url = `${API_ROUTE}forgot-password/`;
      payload = { email: formData.email };
    } else if (isLogin) {
      url = `${API_ROUTE}login/`;
      payload = { email: formData.email, password: formData.password };
    } else {
      url = `${API_ROUTE}signup/`;
      payload = {
        first_name: formData.first_name,
        last_name: formData.last_name,
        email: formData.email,
        password: formData.password,
        referral_code: refCode || undefined,
      };
    }

    try {
      const response = await axios.post(url, payload, {
        headers: { "Content-Type": "application/json" },
      });

      /* ---------------- Forgot password ---------------- */
      if (forgotPassword) {
        toast.success("Reset link sent to your email.", {
          position: "top-right",
          autoClose: 4000,
        });
        setForgotPassword(false);
        return;
      }

      /* ---------------- Login ---------------- */
      if (isLogin) {
        const { token, user } = response.data;

        if (!token || !user) {
          setError("Authentication token or user data is missing.");
          return;
        }

        persistSession(token, user);
        toast.success("Login successful!", {
          position: "top-right",
          autoClose: 2000,
        });

        setTimeout(() => navigate("/"), 1500);
        return;
      }

      /* ---------------- Signup ---------------- */
      const { token, user, requires_verification } = response.data;

      if (!token || !user) {
        setError(
          "Signup returned an incomplete response. Please contact support."
        );
        return;
      }

      persistSession(token, user);
      await registerWithEssentialAuth();

      if (requires_verification) {
        toast.success(
          "Account created! Check your email for the 6-digit code.",
          { position: "top-right", autoClose: 4500 }
        );
        setTimeout(() => navigate("/verify-email"), 800);
      } else {
        toast.success("Welcome aboard 🎉", {
          position: "top-right",
          autoClose: 2000,
        });
        setTimeout(() => navigate("/"), 1200);
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.error ||
        err.response?.data?.detail ||
        "Something went wrong";
      setError(errorMsg);
      toast.error(errorMsg, { position: "top-right", autoClose: 3000 });
    } finally {
      setLoading(false);
    }
  };

  /* ---------------------------------------------------------------- */
  /* Toggle between login / register                                  */
  /* ---------------------------------------------------------------- */
  const toggleMode = () => {
    setError(null);
    setIsLogin((v) => !v);
  };

  /* ---------------------------------------------------------------- */
  /* Render                                                           */
  /* ---------------------------------------------------------------- */
  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: `url('/images/360_F_482855164_dW143XvThVRgP1jNP0cbNjcqgpem1KC5.jpg')`,
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <motion.div
        className="relative w-96 p-6 rounded-lg shadow-xl text-center z-10"
        initial={{ opacity: 0, y: -90 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        <img
          className="w-40 h-30 mx-auto"
          src="/images/hangout.png"
          alt="e-Hangout"
        />

        <h2 className="text-white text-2xl font-semibold mt-4">
          {forgotPassword ? "Forgot Password" : isLogin ? "Login" : "Register"}
        </h2>

        {/* Referral banner — only when registering via a referral link */}
        {refCode && !isLogin && !forgotPassword && (
          <div className="mt-3 px-3 py-2 rounded-lg bg-orange-100 border border-orange-300 text-orange-800 text-sm text-left">
            🎉 You were invited with code{" "}
            <strong className="tracking-wider">{refCode}</strong>. Finish signup to
            join!
          </div>
        )}

        {error && (
          <p className="text-red-400 mt-2 text-sm font-medium">{error}</p>
        )}

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          {!isLogin && !forgotPassword && (
            <>
              <input
                type="text"
                name="first_name"
                placeholder="First Name"
                value={formData.first_name}
                onChange={handleChange}
                className="w-full p-3 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-orange-400"
                required
              />
              <input
                type="text"
                name="last_name"
                placeholder="Last Name"
                value={formData.last_name}
                onChange={handleChange}
                className="w-full p-3 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-orange-400"
                required
              />
            </>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-orange-400"
            required
          />

          {!forgotPassword && (
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-orange-400"
              required
              minLength={6}
            />
          )}

          <div className="flex items-center justify-between text-gray-300 text-sm">
            {!forgotPassword && (
              <label className="flex items-center text-white">
                <input type="checkbox" className="mr-2" /> Remember me
              </label>
            )}
            {isLogin && !forgotPassword && (
              <span
                className="text-orange-500 hover:underline cursor-pointer"
                onClick={() => {
                  setError(null);
                  setForgotPassword(true);
                }}
              >
                Forgot Password?
              </span>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-800 transition font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
            disabled={loading}
          >
            {loading
              ? "Processing..."
              : forgotPassword
              ? "Reset Password"
              : isLogin
              ? "LOGIN"
              : "REGISTER"}
          </button>
        </form>

        {!forgotPassword && (
          <p
            className="text-orange-500 mt-4 cursor-pointer hover:text-orange-800 transition"
            onClick={toggleMode}
          >
            {isLogin
              ? "Don't have an account? Register"
              : "Already have an account? Login"}
          </p>
        )}

        {forgotPassword && (
          <p
            className="text-orange-500 mt-4 cursor-pointer hover:text-orange-800 transition"
            onClick={() => {
              setError(null);
              setForgotPassword(false);
            }}
          >
            Back to Login
          </p>
        )}
      </motion.div>

      <ToastContainer />
    </div>
  );
}