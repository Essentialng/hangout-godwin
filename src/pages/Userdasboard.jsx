
import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Typography, Chip, IconButton,
  Select, MenuItem, InputLabel, FormControl,
} from "@mui/material";
import {
  FaCog, FaSignOutAlt, FaHome, FaUserTie, FaShareAlt, FaCopy,
  FaWhatsapp, FaWallet, FaHistory, FaArrowUp, FaArrowDown,
   FaTicketAlt, FaMapMarkerAlt, FaUserPlus, FaSync,
} from "react-icons/fa";
import { Edit, Explore } from "@mui/icons-material";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip as RTooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import { API_ROUTE } from "../ApisConf/api_config";
import avata from "../assets/profile.jpg";
import bannerImage from "../assets/maxresdefault.jpg";
import banner from "../assets/y2O4cqtylhP8.png";
import banner2 from "../assets/maxresdefault (1).png";

/* ------------------------------------------------------------------ */
const places = [
  { title: "Beach hangout", desc: "Relax and soak up the sun at a scenic beach destination.", img: bannerImage },
  { title: "Outdoor Adventure", desc: "Escape the ordinary and embrace the thrill of nature.", img: banner2 },
  { title: "Private Boat Rides", desc: "Experience the ultimate relaxation on a private boat ride.", img: banner },
];

const CHART_COLORS = ["#f54b02", "#22c55e", "#facc15", "#3b82f6"];

/* ================================================================== */
export default function UserDashboard() {
  const navigate = useNavigate();

  const [UID, setUserID] = useState("");
  const [profile, setProfile] = useState({ first_name: "", last_name: "", email: "" });
  const [openPopup, setOpenPopup] = useState(false);
  const [openPopup2, setOpenPopup2] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [notification, setNotifications] = useState([]);

  /* ---------- Agent state ---------- */
  const [isAgent, setIsAgent] = useState(false);
  const [agent, setAgent] = useState(null);
  const [agentConfig, setAgentConfig] = useState(null);
  const [recentReferrals, setRecentReferrals] = useState([]);
  const [becomingAgent, setBecomingAgent] = useState(false);
  const [needsVerification, setNeedsVerification] = useState(false);

  /* ---------- Wallet state ---------- */
  const [wallet, setWallet] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [withdrawForm, setWithdrawForm] = useState({
    amount: "",
    destination_type: "bank",
    destination_account_name: "",
    destination_account_number: "",
    destination_bank: "",
    destination_bank_code: "",
  });
  const [withdrawing, setWithdrawing] = useState(false);

  /* ---------- Analytics state ---------- */
  const [analytics, setAnalytics] = useState(null);
  const [activity, setActivity] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  /* ---------- Load user data from localStorage ---------- */
  useEffect(() => {
    const stored = localStorage.getItem("user_data");
    if (stored) {
      const u = JSON.parse(stored);
      setUserID(u.id);
      setProfile({
        first_name: u.first_name || "",
        last_name: u.last_name || "",
        email: u.email || "",
      });
    }
  }, []);

  /* ---------- Fetch profile ---------- */
  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token) return;
    axios.get(`${API_ROUTE}/profile/`, {
      headers: { Authorization: `Token ${token}` },
    })
      .then((r) => setProfile(r.data))
      .catch(() => {});
  }, []);

  /* ---------- Fetch notifications ---------- */
  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (!token || !UID) return;
    axios.get(`${API_ROUTE}get-notification/${UID}/`, {
      headers: { Authorization: `Token ${token}` },
    })
      .then((r) => setNotifications(r.data))
      .catch(() => {});
  }, [UID]);

  /* ---------- Shared token helper ---------- */
  const token = () => localStorage.getItem("auth_token");
  const authHeader = useCallback(() => ({
    headers: { Authorization: `Token ${token()}` },
  }), []);

  /* ---------- Fetch wallet ---------- */
  const fetchWallet = useCallback(async () => {
    if (!token()) return;
    try {
      const r = await axios.get(`${API_ROUTE}/wallet/`, authHeader());
      setWallet(r.data.wallet);
      setTransactions(r.data.recent_transactions || []);
    } catch (e) { /* ignore */ }
  }, [authHeader]);

  /* ---------- Fetch withdrawals ---------- */
  const fetchWithdrawals = useCallback(async () => {
    if (!token()) return;
    try {
      const r = await axios.get(`${API_ROUTE}/wallet/withdrawals/`, authHeader());
      setWithdrawals(r.data || []);
    } catch (e) { /* ignore */ }
  }, [authHeader]);

  /* ---------- Fetch agent status ---------- */
  useEffect(() => {
    if (!token()) return;
    axios.get(`${API_ROUTE}/agents/status/`, authHeader())
      .then((r) => {
        setIsAgent(r.data.is_agent);
        if (r.data.is_agent) fetchAgentDashboard();
      })
      .catch(() => setIsAgent(false));

    axios.get(`${API_ROUTE}/agents/config/`)
      .then((r) => setAgentConfig(r.data))
      .catch(() => {});
  }, []); // eslint-disable-line

  /* ---------- Fetch agent dashboard ---------- */
  const fetchAgentDashboard = async () => {
    if (!token()) return;
    try {
      const r = await axios.get(`${API_ROUTE}/agents/me/`, authHeader());
      setAgent(r.data.agent);
      if (r.data.config) setAgentConfig(r.data.config);
      setRecentReferrals(r.data.recent_referrals || []);
    } catch (e) { /* ignore */ }
  };

  /* ---------- Fetch analytics ---------- */
  const fetchAnalytics = useCallback(async () => {
    if (!token()) return;
    try {
      const r = await axios.get(`${API_ROUTE}/agents/analytics/`, authHeader());
      setAnalytics(r.data);
    } catch (e) { setAnalytics(null); }
  }, [authHeader]);

  /* ---------- Fetch activity ---------- */
  const fetchActivity = useCallback(async () => {
    if (!token()) return;
    try {
      const r = await axios.get(`${API_ROUTE}/activity/me/`, authHeader());
      setActivity(r.data || []);
    } catch (e) { setActivity([]); }
  }, [authHeader]);

  /* ---------- Boot: wallet + withdrawals ---------- */
  useEffect(() => {
    fetchWallet();
    fetchWithdrawals();
  }, [fetchWallet, fetchWithdrawals]);

  /* ---------- Tab-driven fetch ---------- */
  useEffect(() => {
    if (activeTab === "wallet") {
      fetchWallet();
      fetchWithdrawals();
    }
    if (activeTab === "agent") {
      fetchAgentDashboard();
      fetchAnalytics();
    }
    if (activeTab === "activity") {
      fetchActivity();
    }
  }, [activeTab]); // eslint-disable-line

  /* ---------- Refresh helper ---------- */
  const refreshAll = async () => {
    setRefreshing(true);
    await Promise.all([
      fetchWallet(),
      fetchWithdrawals(),
      fetchActivity(),
      isAgent ? fetchAgentDashboard() : null,
      isAgent ? fetchAnalytics() : null,
    ]);
    setRefreshing(false);
    toast.success("Refreshed", { autoClose: 1500 });
  };

  /* ---------- Become an agent ---------- */
  const handleBecomeAgent = async () => {
    if (!token()) return;
    setBecomingAgent(true);
    try {
      await axios.post(`${API_ROUTE}/agents/become/`, {}, authHeader());
      toast.success("🎉 You're now an agent!");
      setIsAgent(true);
      await fetchAgentDashboard();
      setActiveTab("agent");
    } catch (err) {
      const d = err?.response?.data || {};
      if (d.requires_verification) {
        setNeedsVerification(true);
        toast.info("Verify your email to unlock agent features.");
      } else {
        toast.error(d.error || "Could not upgrade right now.");
      }
    } finally {
      setBecomingAgent(false);
    }
  };

  /* ---------- Withdraw ---------- */
  const submitWithdrawal = async () => {
    if (!token()) return;
    setWithdrawing(true);
    try {
      const r = await axios.post(
        `${API_ROUTE}/wallet/withdraw/`,
        withdrawForm,
        authHeader()
      );
      toast.success("Withdrawal requested — processing within 24h.");
      setWithdrawOpen(false);
      setWithdrawForm({
        amount: "",
        destination_type: "bank",
        destination_account_name: "",
        destination_account_number: "",
        destination_bank: "",
        destination_bank_code: "",
      });
      await fetchWallet();
      await fetchWithdrawals();
    } catch (err) {
      toast.error(
        err?.response?.data?.error || "Withdrawal failed. Please try again."
      );
    } finally {
      setWithdrawing(false);
    }
  };

  /* ---------- Profile save ---------- */
  const handleSave = async () => {
    if (!token()) return;
    try {
      const r = await axios.put(`${API_ROUTE}/profile/`, profile, authHeader());
      setProfile(r.data);
      setOpenPopup2(false);
      toast.success("Profile updated!");
    } catch (err) {
      toast.error("Update failed. Please try again.");
    }
  };

  const handleLogoutConfirm = () => {
    localStorage.clear();
    navigate("/SignIn");
  };

  /* ---------- Share helpers ---------- */
  const copyReferralLink = async () => {
    if (!agent?.referral_link) return;
    try {
      await navigator.clipboard.writeText(agent.referral_link);
      toast.success("Referral link copied!");
    } catch {
      toast.error("Copy failed — long press to copy.");
    }
  };
  const shareViaWhatsApp = () => {
    if (!agent?.referral_link) return;
    const t = encodeURIComponent(
      `Join me on e-Hangout! ${agent.referral_link}`
    );
    window.open(`https://wa.me/?text=${t}`, "_blank");
  };
  const shareNative = async () => {
    if (!agent?.referral_link) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Join e-Hangout",
          url: agent.referral_link,
        });
      } catch { /* cancelled */ }
    } else copyReferralLink();
  };

  /* ---------- Render ---------- */
  const balance = Number(wallet?.balance ?? 0);
  const canWithdraw = balance >= Number(agentConfig?.min_withdrawal ?? 1000);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#f3f6fb]">
      {/* ================= Sidebar ================= */}
      <aside className="w-full md:w-64 bg-white shadow-lg flex-shrink-0">
        <div className="text-center py-6 px-4 border-b">
          <img
            src={avata}
            alt="Profile"
            className="w-20 h-20 rounded-full mx-auto border-2 border-orange-200"
          />
          <p className="text-lg font-semibold mt-2">
            {profile.first_name} {profile.last_name}
          </p>
          <p className="text-xs text-gray-500">{profile.email}</p>
          {isAgent && (
            <Chip
              label="Agent"
              color="warning"
              size="small"
              sx={{ mt: 1, fontWeight: 700 }}
            />
          )}
        </div>

        <nav className="p-3 space-y-1">
          <SideItem
            icon={<FaHome />} label="Dashboard"
            active={activeTab === "home"}
            onClick={() => setActiveTab("home")}
          />
          {isAgent && (
            <SideItem
              icon={<FaUserTie />} label="Agent Dashboard"
              active={activeTab === "agent"}
              onClick={() => setActiveTab("agent")}
            />
          )}
          <SideItem
            icon={<FaWallet />} label="Wallet"
            active={activeTab === "wallet"}
            badge={wallet ? `₦${balance.toLocaleString()}` : null}
            onClick={() => setActiveTab("wallet")}
          />
          <SideItem
            icon={<FaHistory />} label="Activity"
            active={activeTab === "activity"}
            onClick={() => setActiveTab("activity")}
          />
          <SideItem
            icon={<FaCog />} label="Account"
            active={activeTab === "profile"}
            onClick={() => setActiveTab("profile")}
          />
          <SideItem
            icon={<FaHome />} label="Messages"
            active={activeTab === "message"}
            onClick={() => setActiveTab("message")}
          />
          <SideItem
            icon={<FaSignOutAlt />} label="Logout"
            onClick={() => setOpenPopup(true)}
          />
        </nav>
      </aside>

      {/* ================= Main ================= */}
      <main className="flex-1 p-4 md:p-8">
        {/* ---------------- HOME ---------------- */}
        {activeTab === "home" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-extrabold text-gray-900">
                Welcome, {profile.first_name}! 👋
              </h1>
              <IconButton onClick={refreshAll} disabled={refreshing}>
                <FaSync className={refreshing ? "animate-spin" : ""} />
              </IconButton>
            </div>

            {/* Wallet summary card */}
            <div className="bg-gradient-to-r from-orange-500 to-orange-400 rounded-2xl p-6 text-white shadow-lg mb-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs uppercase tracking-wide text-orange-100">
                    Wallet balance
                  </p>
                  <p className="text-4xl font-extrabold mt-1">
                    ₦{balance.toLocaleString()}
                  </p>
                  <p className="text-xs text-orange-100 mt-1">
                    Earned: ₦{Number(wallet?.total_earned ?? 0).toLocaleString()} · Withdrawn: ₦{Number(wallet?.total_withdrawn ?? 0).toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab("wallet")}
                  className="bg-white text-orange-600 px-5 py-2 rounded-lg font-bold hover:bg-orange-50"
                >
                  Open Wallet
                </button>
              </div>
            </div>

            {/* Become an agent CTA */}
            {!isAgent && agentConfig?.is_program_active && (
              <div className="bg-gradient-to-r from-indigo-600 to-purple-500 rounded-2xl shadow-lg p-6 flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                <div className="text-white">
                  <h3 className="text-2xl font-extrabold mb-1">
                    💰 Become an Agent & Earn
                  </h3>
                  <p className="text-indigo-100 max-w-lg">
                    Earn{" "}
                    <strong>
                      ₦{Number(agentConfig?.per_referral_reward ?? 100).toLocaleString()}
                    </strong>{" "}
                    for every friend who signs up with your link and verifies their email.
                  </p>
                </div>
                <Button
                  onClick={handleBecomeAgent}
                  disabled={becomingAgent}
                  sx={{
                    backgroundColor: "#fff",
                    color: "#4338ca",
                    fontWeight: 700,
                    px: 4,
                    py: 1.5,
                    whiteSpace: "nowrap",
                    "&:hover": { backgroundColor: "#e0e7ff" },
                  }}
                >
                  <FaUserTie style={{ marginRight: 8 }} />
                  {becomingAgent ? "Upgrading…" : "Become an Agent"}
                </Button>
              </div>
            )}

            {/* Verification prompt */}
            {needsVerification && !isAgent && (
              <div className="bg-yellow-50 border border-yellow-400 rounded-xl p-4 flex items-center justify-between mb-6">
                <p className="text-yellow-800 text-sm">
                  ⚠️ Verify your email to unlock agent features and withdrawals.
                </p>
                <button
                  onClick={() => navigate("/verify-email")}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg font-semibold"
                >
                  Verify now
                </button>
              </div>
            )}

            {/* Explore */}
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              🌍 Explore Hangout Places
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {places.map((place, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl shadow hover:shadow-lg overflow-hidden transition"
                >
                  <img
                    src={place.img}
                    alt={place.title}
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      {place.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">{place.desc}</p>
                    <button
                      onClick={() => navigate("/HangoutPlaces")}
                      className="w-full flex items-center justify-center px-4 py-2 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600"
                    >
                      <Explore className="mr-2" fontSize="small" /> Explore
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ---------------- AGENT TAB ---------------- */}
        {activeTab === "agent" && isAgent && agent && (
          <AgentDashboardPanel
            agent={agent}
            referrals={recentReferrals}
            config={agentConfig}
            analytics={analytics}
            onCopy={copyReferralLink}
            onWhatsApp={shareViaWhatsApp}
            onShare={shareNative}
          />
        )}

        {/* ---------------- WALLET TAB ---------------- */}
        {activeTab === "wallet" && (
          <WalletPanel
            wallet={wallet}
            transactions={transactions}
            withdrawals={withdrawals}
            minWithdrawal={Number(agentConfig?.min_withdrawal ?? 1000)}
            onWithdraw={() => setWithdrawOpen(true)}
            onRefresh={() => { fetchWallet(); fetchWithdrawals(); }}
          />
        )}

        {/* ---------------- ACTIVITY TAB ---------------- */}
        {activeTab === "activity" && (
          <ActivityPanel activity={activity} onRefresh={fetchActivity} />
        )}

        {/* ---------------- PROFILE TAB ---------------- */}
        {activeTab === "profile" && (
          <section className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-1">
              Account Information
            </h2>
            <p className="text-gray-500 text-center text-sm mb-6">
              Update your profile details
            </p>
            <img
              src={avata}
              alt="Profile"
              className="w-24 h-24 rounded-full mx-auto mb-6 border-2 border-gray-300"
            />
            <TextField
              label="First Name" fullWidth value={profile.first_name}
              onChange={(e) => setProfile({ ...profile, first_name: e.target.value })}
              sx={{ mb: 2 }}
            />
            <TextField
              label="Last Name" fullWidth value={profile.last_name}
              onChange={(e) => setProfile({ ...profile, last_name: e.target.value })}
              sx={{ mb: 2 }}
            />
            <TextField
              label="Email" fullWidth value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              sx={{ mb: 3 }}
            />
            <Button
              variant="contained"
              fullWidth
              sx={{ backgroundColor: "#f54b02", "&:hover": { backgroundColor: "#d94306" } }}
              onClick={handleSave}
            >
              Save Changes
            </Button>
          </section>
        )}

        {/* ---------------- MESSAGES TAB ---------------- */}
        {activeTab === "message" && (
          <section className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Messages & Notifications
            </h2>
            {notification.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No messages yet. We're glad you're here!
              </p>
            ) : (
              notification.map((n, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-4 mb-3 border">
                  <p className="font-bold text-gray-900">{n.title}</p>
                  <p className="text-sm text-gray-600">From: {n.sender_name}</p>
                  <p className="text-sm text-gray-700 mt-1">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(n.sent_at).toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </section>
        )}
      </main>

      {/* ================= Withdraw Dialog ================= */}
      <Dialog open={withdrawOpen} onClose={() => setWithdrawOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Withdraw Funds</DialogTitle>
        <DialogContent>
          <p className="text-sm text-gray-500 mb-4">
            Minimum ₦{Number(agentConfig?.min_withdrawal ?? 1000).toLocaleString()}.
            Funds are transferred to your account within 24 hours.
          </p>
          <TextField
            label="Amount (₦)" type="number" fullWidth margin="dense"
            value={withdrawForm.amount}
            onChange={(e) => setWithdrawForm({ ...withdrawForm, amount: e.target.value })}
          />
          <FormControl fullWidth margin="dense">
            <InputLabel>Destination</InputLabel>
            <Select
              value={withdrawForm.destination_type}
              label="Destination"
              onChange={(e) => setWithdrawForm({ ...withdrawForm, destination_type: e.target.value })}
            >
              <MenuItem value="bank">Bank Transfer</MenuItem>
              <MenuItem value="paystack">Paystack</MenuItem>
              <MenuItem value="flutterwave">Flutterwave</MenuItem>
            </Select>
          </FormControl>
          <TextField
            label="Account Name" fullWidth margin="dense"
            value={withdrawForm.destination_account_name}
            onChange={(e) => setWithdrawForm({ ...withdrawForm, destination_account_name: e.target.value })}
          />
          <TextField
            label="Account Number" fullWidth margin="dense"
            value={withdrawForm.destination_account_number}
            onChange={(e) => setWithdrawForm({ ...withdrawForm, destination_account_number: e.target.value })}
          />
          <TextField
            label="Bank Name" fullWidth margin="dense"
            value={withdrawForm.destination_bank}
            onChange={(e) => setWithdrawForm({ ...withdrawForm, destination_bank: e.target.value })}
          />
          <TextField
            label="Bank Code (for Paystack)" fullWidth margin="dense"
            helperText="Optional — required if destination is Paystack"
            value={withdrawForm.destination_bank_code}
            onChange={(e) => setWithdrawForm({ ...withdrawForm, destination_bank_code: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setWithdrawOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            sx={{ backgroundColor: "#f54b02", "&:hover": { backgroundColor: "#d94306" } }}
            onClick={submitWithdrawal}
            disabled={withdrawing}
          >
            {withdrawing ? "Processing…" : "Request Withdrawal"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ================= Logout Dialog ================= */}
      <Dialog open={openPopup} onClose={() => setOpenPopup(false)}>
        <DialogTitle>Confirm Logout</DialogTitle>
        <DialogContent>Are you sure you want to log out?</DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenPopup(false)}>Cancel</Button>
          <Button onClick={handleLogoutConfirm} color="error">Logout</Button>
        </DialogActions>
      </Dialog>

      <ToastContainer position="top-right" />
    </div>
  );
}

/* ================================================================== */
/* Sidebar item                                                        */
/* ================================================================== */
function SideItem({ icon, label, active, badge, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition ${
        active ? "bg-orange-100 text-orange-700" : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      <span className="flex items-center">
        <span className="mr-3">{icon}</span> {label}
      </span>
      {badge && (
        <span className="text-xs font-bold bg-orange-500 text-white px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </button>
  );
}

/* ================================================================== */
/* WALLET PANEL                                                        */
/* ================================================================== */
function WalletPanel({ wallet, transactions, withdrawals, minWithdrawal, onWithdraw, onRefresh }) {
  const balance = Number(wallet?.balance ?? 0);
  const canWithdraw = balance >= minWithdrawal;

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Wallet</h2>
        <IconButton onClick={onRefresh}><FaSync /></IconButton>
      </div>

      {/* Balance card */}
      <div className="bg-gradient-to-r from-orange-500 to-orange-400 rounded-2xl p-6 text-white shadow-lg mb-6">
        <p className="text-xs uppercase text-orange-100">Available balance</p>
        <p className="text-4xl font-extrabold mt-1">
          ₦{balance.toLocaleString()}
        </p>
        <div className="flex gap-6 mt-3 text-sm text-orange-50">
          <span>Earned: ₦{Number(wallet?.total_earned ?? 0).toLocaleString()}</span>
          <span>Withdrawn: ₦{Number(wallet?.total_withdrawn ?? 0).toLocaleString()}</span>
        </div>
        <button
          onClick={onWithdraw}
          disabled={!canWithdraw}
          className="mt-5 bg-white text-orange-600 px-6 py-3 rounded-lg font-bold hover:bg-orange-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FaArrowUp className="inline mr-2" />
          {canWithdraw ? "Withdraw Funds" : `Min ₦${minWithdrawal.toLocaleString()} to withdraw`}
        </button>
      </div>

      {/* Transactions */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h3 className="font-bold text-gray-900 mb-4">Recent Transactions</h3>
        {transactions.length === 0 ? (
          <p className="text-gray-500 text-sm py-4">
            No transactions yet. Refer friends to start earning!
          </p>
        ) : (
          transactions.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center ${
                    t.direction === "credit"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-500"
                  }`}
                >
                  {t.direction === "credit" ? <FaArrowDown /> : <FaArrowUp />}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    {t.description || t.kind}
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(t.created_at).toLocaleString()}
                  </p>
                </div>
              </div>
              <p
                className={`font-bold ${
                  t.direction === "credit" ? "text-green-600" : "text-red-500"
                }`}
              >
                {t.direction === "credit" ? "+" : "-"}₦
                {Number(t.amount).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>

      {/* Withdrawals */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="font-bold text-gray-900 mb-4">Withdrawal History</h3>
        {withdrawals.length === 0 ? (
          <p className="text-gray-500 text-sm py-4">No withdrawals yet.</p>
        ) : (
          withdrawals.map((w) => (
            <div
              key={w.id}
              className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                  {/* <FaBank /> */}
                </div>
                <div>
                  <p className="text-sm font-medium">
                    ₦{Number(w.amount).toLocaleString()} → {w.destination_account_name}
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(w.requested_at).toLocaleDateString()} ·{" "}
                    {w.destination_bank || w.destination_type}
                  </p>
                </div>
              </div>
              <span
                className={`text-xs px-2 py-1 rounded-full font-bold ${
                  w.status === "paid"
                    ? "bg-green-100 text-green-700"
                    : w.status === "rejected" || w.status === "failed"
                    ? "bg-red-100 text-red-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {w.status}
              </span>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

/* ================================================================== */
/* ACTIVITY PANEL                                                      */
/* ================================================================== */
function ActivityPanel({ activity, onRefresh }) {
  const iconFor = (type) => {
    switch (type) {
      case "referral": return <FaUserPlus />;
      case "wallet": return <FaWallet />;
      case "withdrawal": return <FaUserPlus />;
      case "booking": return <FaTicketAlt />;
      default: return <FaHistory />;
    }
  };
  const colorFor = (color) => {
    switch (color) {
      case "green": return "bg-green-100 text-green-600";
      case "red": return "bg-red-100 text-red-600";
      case "yellow": return "bg-yellow-100 text-yellow-600";
      case "blue": return "bg-blue-100 text-blue-600";
      case "purple": return "bg-purple-100 text-purple-600";
      default: return "bg-orange-100 text-orange-600";
    }
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Activity</h2>
        <IconButton onClick={onRefresh}><FaSync /></IconButton>
      </div>

      {activity.length === 0 ? (
        <div className="bg-white rounded-2xl shadow p-8 text-center text-gray-500">
          Nothing here yet. Your referrals, earnings, withdrawals, and bookings
          will appear here as they happen.
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow p-6">
          <ul className="space-y-4">
            {activity.map((a) => (
              <li key={a.id} className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${colorFor(a.color)}`}>
                  {iconFor(a.type)}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">{a.title}</p>
                  <p className="text-xs text-gray-500">{a.subtitle}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(a.timestamp).toLocaleString()}
                  </p>
                </div>
                {a.amount != null && (
                  <p
                    className={`text-sm font-bold ${
                      a.amount >= 0 ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {a.amount >= 0 ? "+" : ""}
                    ₦{Math.abs(a.amount).toLocaleString()}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/* ================================================================== */
/* AGENT DASHBOARD PANEL (with analytics graphs)                      */
/* ================================================================== */
function AgentDashboardPanel({ agent, referrals, config, analytics, onCopy, onWhatsApp, onShare }) {
  const reward = Number(config?.per_referral_reward ?? 100);

  /* Prepare chart data */
  const dailyRefData = (analytics?.daily_referrals || []).map((d) => ({
    day: new Date(d.day).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
    total: d.total,
    qualified: d.qualified,
  }));
  const dailyEarnData = (analytics?.daily_earnings || []).map((d) => ({
    day: new Date(d.day).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
    earned: d.total,
  }));
  const pieData = analytics?.totals
    ? [
        { name: "Qualified", value: analytics.totals.qualified },
        { name: "Pending", value: analytics.totals.pending },
        { name: "Rejected", value: analytics.totals.rejected },
      ]
    : [];

  return (
    <section className="max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Agent Dashboard</h2>

      {/* Referral card */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h3 className="font-bold text-gray-900 mb-3">Your Referral Code</h3>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-[220px] bg-orange-50 border-2 border-dashed border-orange-300 rounded-lg px-4 py-3 flex items-center justify-between">
            <code className="text-orange-700 font-bold text-xl tracking-wider">
              {agent.referral_code}
            </code>
            <IconButton onClick={onCopy} size="small">
              <FaCopy className="text-orange-600" />
            </IconButton>
          </div>
          <button
            onClick={onWhatsApp}
            className="flex items-center px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold"
          >
            <FaWhatsapp className="mr-2" /> WhatsApp
          </button>
          <button
            onClick={onShare}
            className="flex items-center px-4 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold"
          >
            <FaShareAlt className="mr-2" /> Share
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-3 break-all">
          {agent.referral_link}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatBox label="Qualified" value={agent.total_qualified ?? 0} />
        <StatBox label="Earned" value={`₦${Number(agent.total_earned ?? 0).toLocaleString()}`} highlight />
        <StatBox label="Per Referral" value={`₦${reward.toLocaleString()}`} />
        <StatBox label="Pending" value={analytics?.totals?.pending ?? 0} />
      </div>

      {/* Charts */}
      {analytics && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Daily referrals */}
          <div className="bg-white rounded-2xl shadow p-5">
            <h3 className="font-bold text-gray-900 mb-3">Referrals — Last 30 days</h3>
            {dailyRefData.length === 0 ? (
              <p className="text-gray-500 text-sm py-10 text-center">No data yet</p>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={dailyRefData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                  <RTooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="total" fill="#f54b02" name="Total" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="qualified" fill="#22c55e" name="Qualified" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Daily earnings */}
          <div className="bg-white rounded-2xl shadow p-5">
            <h3 className="font-bold text-gray-900 mb-3">Earnings — Last 30 days</h3>
            {dailyEarnData.length === 0 ? (
              <p className="text-gray-500 text-sm py-10 text-center">No earnings yet</p>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={dailyEarnData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <RTooltip formatter={(v) => `₦${Number(v).toLocaleString()}`} />
                  <Line
                    type="monotone"
                    dataKey="earned"
                    stroke="#f54b02"
                    strokeWidth={3}
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Funnel pie */}
          <div className="bg-white rounded-2xl shadow p-5">
            <h3 className="font-bold text-gray-900 mb-3">Referral Funnel</h3>
            {pieData.every((p) => p.value === 0) ? (
              <p className="text-gray-500 text-sm py-10 text-center">No data yet</p>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                  >
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <RTooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Wallet summary */}
          <div className="bg-white rounded-2xl shadow p-5">
            <h3 className="font-bold text-gray-900 mb-3">Wallet Summary</h3>
            <div className="space-y-3 mt-4">
              <SummaryRow label="Balance" value={`₦${Number(analytics.wallet_summary.balance).toLocaleString()}`} />
              <SummaryRow label="Total earned" value={`₦${Number(analytics.wallet_summary.total_earned).toLocaleString()}`} />
              <SummaryRow label="Total withdrawn" value={`₦${Number(analytics.wallet_summary.total_withdrawn).toLocaleString()}`} />
            </div>
          </div>
        </div>
      )}

      {/* Recent referrals */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="font-bold text-gray-900 mb-4">Recent Referrals</h3>
        {referrals.length === 0 ? (
          <p className="text-gray-500 text-sm py-6 text-center">
            No referrals yet. Share your link to get started!
          </p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {referrals.map((r) => (
              <li key={r.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium text-gray-800">{r.referred_username}</p>
                  <p className="text-xs text-gray-500">{r.referred_email || "—"}</p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded-full font-bold ${
                    r.status === "qualified"
                      ? "bg-green-100 text-green-700"
                      : r.status === "rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {r.status === "qualified"
                    ? `+₦${Number(r.reward_snapshot).toLocaleString()}`
                    : r.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
function StatBox({ label, value, highlight }) {
  return (
    <div className={`rounded-xl p-4 ${highlight ? "bg-orange-50" : "bg-white"} shadow`}>
      <p className="text-xs uppercase text-gray-500 font-semibold mb-1">{label}</p>
      <p className={`text-2xl font-extrabold ${highlight ? "text-orange-600" : "text-gray-900"}`}>
        {value}
      </p>
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-gray-600">{label}</span>
      <span className="font-bold text-gray-900">{value}</span>
    </div>
  );
}