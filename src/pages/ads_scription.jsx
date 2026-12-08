
import { useState, useEffect } from "react";
import {
  Dialog,
  TextField,
  Button,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Divider } from "antd";
import banner2 from "../assets/6eb024893ca8d69c7e1ed16821b0e8bd.png";
import Partners from '../components/essentialBrand';
import { useNavigate } from "react-router-dom";
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import SendToMobileIcon from '@mui/icons-material/SendToMobile';
import OfflinePinIcon from '@mui/icons-material/OfflinePin';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PeopleIcon from '@mui/icons-material/People';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PaymentIcon from '@mui/icons-material/Payment';
import CloseIcon from '@mui/icons-material/Close';
import PublicIcon from '@mui/icons-material/Public';
import InfoIcon from '@mui/icons-material/Info';

const PAYMENT_PK = import.meta.env.VITE_PAYMENT_API_KEY;
const API_EXCHANGE_RATE = import.meta.env.VITE_EXCHANGE_RATE_API_KEY;

const AdsSub = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [userId, setUserID] = useState([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [openPopupLogin, setOpenPopup] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCurrencyInfo, setShowCurrencyInfo] = useState(false);

  // Currency and location state
  const [userCurrency, setUserCurrency] = useState("USD");
  const [countryName, setCountryName] = useState("United States");
  const [countryCode, setCountryCode] = useState("US");
  const [userCountryFlag, setUserCountryFlag] = useState("🇺🇸");
  
  // Plan amounts in USD (base currency)
  const BASIC_USD = 64;
  const PREMIUM_USD = 318;
  
  // Converted amounts in user's currency
  const [basicAmount, setBasicAmount] = useState(null);
  const [premiumAmount, setPremiumAmount] = useState(null);
  const [exchangeRate, setExchangeRate] = useState(1);
  const [currencySymbol, setCurrencySymbol] = useState("$");
  const [isNGN, setIsNGN] = useState(false);

  // Currency symbols map
  const currencySymbols = {
    USD: "$",
    NGN: "₦",
    EUR: "€",
    GBP: "£",
    GHS: "GH₵",
    KES: "KSh",
    ZAR: "R",
    CAD: "CA$",
    AUD: "AU$",
    JPY: "¥",
    CNY: "¥",
    INR: "₹",
    BRL: "R$",
    MXN: "$",
    SGD: "S$",
    CHF: "Fr",
    SEK: "kr",
    NOK: "kr",
    DKK: "kr",
    PLN: "zł",
    RUB: "₽",
    TRY: "₺",
    AED: "د.إ",
    SAR: "﷼",
    PKR: "₨",
    EGP: "E£",
  };

  // Country to currency mapping for common countries
  const countryCurrencyMap = {
    NG: "NGN",
    GH: "GHS", 
    KE: "KES",
    ZA: "ZAR",
    US: "USD",
    GB: "GBP",
    CA: "CAD",
    AU: "AUD",
    DE: "EUR",
    FR: "EUR",
    ES: "EUR",
    IT: "EUR",
    NL: "EUR",
    BE: "EUR",
    PT: "EUR",
    AT: "EUR",
    IE: "EUR",
    FI: "EUR",
    GR: "EUR",
    JP: "JPY",
    CN: "CNY",
    IN: "INR",
    BR: "BRL",
    MX: "MXN",
    SG: "SGD",
    CH: "CHF",
    SE: "SEK",
    NO: "NOK",
    DK: "DKK",
    PL: "PLN",
    RU: "RUB",
    TR: "TRY",
    AE: "AED",
    SA: "SAR",
    PK: "PKR",
    EG: "EGP",
  };

  // Country flag emoji map
  const countryFlags = {
    NG: "🇳🇬", GH: "🇬🇭", KE: "🇰🇪", ZA: "🇿🇦",
    US: "🇺🇸", GB: "🇬🇧", CA: "🇨🇦", AU: "🇦🇺",
    DE: "🇩🇪", FR: "🇫🇷", ES: "🇪🇸", IT: "🇮🇹",
    NL: "🇳🇱", BE: "🇧🇪", PT: "🇵🇹", AT: "🇦🇹",
    IE: "🇮🇪", FI: "🇫🇮", GR: "🇬🇷", JP: "🇯🇵",
    CN: "🇨🇳", IN: "🇮🇳", BR: "🇧🇷", MX: "🇲🇽",
    SG: "🇸🇬", CH: "🇨🇭", SE: "🇸🇪", NO: "🇳🇴",
    DK: "🇩🇰", PL: "🇵🇱", RU: "🇷🇺", TR: "🇹🇷",
    AE: "🇦🇪", SA: "🇸🇦", PK: "🇵🇰", EG: "🇪🇬",
  };

  // Load Paystack script
  useEffect(() => {
    const loadPaystackScript = () => {
      if (!window.PaystackPop) {
        const script = document.createElement('script');
        script.src = 'https://js.paystack.co/v1/inline.js';
        script.async = true;
        document.body.appendChild(script);
      }
    };
    loadPaystackScript();
  }, []);

  // Format currency
  const formatCurrency = (value, currency, symbol) => {
    if (!value) return `${symbol || '$'}0.00`;
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: currency || "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  // Simple currency formatter with symbol
  const formatWithSymbol = (value, symbol, currency) => {
    if (!value) return `${symbol}0.00`;
    const formatted = new Intl.NumberFormat(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
    return `${symbol}${formatted}`;
  };

  // Cache helper
  const cacheRate = (currency, rate) => {
    const cacheData = { rate, timestamp: Date.now() };
    localStorage.setItem(`rate_${currency}`, JSON.stringify(cacheData));
  };

  const getCachedRate = (currency) => {
    const cache = localStorage.getItem(`rate_${currency}`);
    if (!cache) return null;
    const { rate, timestamp } = JSON.parse(cache);
    const oneDay = 1000 * 60 * 60 * 24;
    if (Date.now() - timestamp < oneDay) return rate;
    return null;
  };

  // Fetch user info and currency conversion
  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const locRes = await fetch("https://ipapi.co/json/");
        const locData = await locRes.json();

        const country = locData.country_name || "United States";
        const code = locData.country_code || "US";
        
        // Get currency based on country or fallback to USD
        let currency = countryCurrencyMap[code] || "USD";
        let symbol = currencySymbols[currency] || "$";
        let flag = countryFlags[code] || "🌍";

        setCountryName(country);
        setCountryCode(code);
        setUserCurrency(currency);
        setCurrencySymbol(symbol);
        setUserCountryFlag(flag);
        setIsNGN(currency === "NGN");

        // If currency is NGN, we already have the rate
        let rate = 1;
        if (currency !== "USD") {
          const cachedRate = getCachedRate(currency);
          if (cachedRate) {
            rate = cachedRate;
          } else {
            try {
              const rateRes = await fetch(
                `https://v6.exchangerate-api.com/v6/${API_EXCHANGE_RATE}/pair/USD/${currency}`
              );
              const rateData = await rateRes.json();
              rate = rateData.conversion_rate || 1;
              cacheRate(currency, rate);
            } catch (error) {
              console.error("Error fetching rate:", error);
              rate = 1;
            }
          }
        }
        setExchangeRate(rate);

        // Calculate amounts in user's currency
        setBasicAmount(BASIC_USD * rate);
        setPremiumAmount(PREMIUM_USD * rate);

      } catch (error) {
        console.error("Error fetching info:", error);
        // Fallback to USD
        setUserCurrency("USD");
        setCurrencySymbol("$");
        setCountryName("United States");
        setCountryCode("US");
        setUserCountryFlag("🇺🇸");
        setIsNGN(false);
        setExchangeRate(1);
        setBasicAmount(BASIC_USD);
        setPremiumAmount(PREMIUM_USD);
      } finally {
        setLoading(false);
      }
    };

    fetchUserInfo();
  }, []);

  // Check user login status
  useEffect(() => {
    const storedUserData = localStorage.getItem("user_data");
    if (storedUserData) {
      const parsedData = JSON.parse(storedUserData);
      setUser(parsedData);
      setUserID(parsedData.uid);
      console.log('User logged in:', parsedData.email);
    }
  }, []);

  // Get plan details
  const getPlanDetails = (plan) => {
    const plans = {
      Basic: {
        name: "Basic Plan",
        description: "Perfect for small events and local gatherings",
        usdAmount: BASIC_USD,
        localAmount: basicAmount,
        features: [
          "Featured listing for 7 days",
          "500+ targeted impressions",
          "Basic analytics dashboard",
          "Email support",
          "Social media promotion"
        ],
        bonus: "Spend within 21 days to get $20 bonus credit"
      },
      Premium: {
        name: "Premium Plan",
        description: "Ideal for large events and maximum exposure",
        usdAmount: PREMIUM_USD,
        localAmount: premiumAmount,
        features: [
          "Featured listing for 30 days",
          "5000+ targeted impressions",
          "Advanced analytics dashboard",
          "Priority support",
          "Multi-platform promotion",
          "Geo-targeted advertising",
          "Social media boost"
        ],
        bonus: "Spend within 3 months to get $100 bonus credit"
      }
    };
    return plans[plan];
  };

  const openPopup = (plan) => {
    console.log("Opening popup for plan:", plan);
    console.log("User:", user);
    
    if (!user) {
      setOpenPopup(true);
      return;
    }
    setSelectedPlan(plan);
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    setSelectedPlan(null);
    setIsProcessing(false);
  };

  const handleClosePopup = () => {
    setOpenPopup(false);
    navigate("/SignIn");
  };

  const handlePayment = (plan) => {
    console.log("Processing payment for plan:", plan);
    console.log("User currency:", userCurrency);
    
    setIsProcessing(true);
    
    const details = getPlanDetails(plan);
    
    // Pay in user's local currency
    const currency = userCurrency;
    let amountInSmallestUnit;
    
    if (currency === "NGN") {
      // NGN uses kobo (100 kobo = 1 NGN)
      amountInSmallestUnit = Math.round(details.localAmount * 100);
    } else if (currency === "USD") {
      // USD uses cents (100 cents = 1 USD)
      amountInSmallestUnit = Math.round(details.usdAmount * 100);
    } else {
      // For other currencies, use the smallest unit (usually 100 = 1)
      // Paystack accepts amount in the currency's smallest unit
      amountInSmallestUnit = Math.round(details.localAmount * 100);
    }

    // Add Paystack charge (1.5% + fixed fee)
    // For NGN: 50 NGN fixed fee, for others: $0.50 or equivalent
    const fixedFee = currency === "NGN" ? 5000 : 50; // in smallest unit
    const charge = Math.round(amountInSmallestUnit * 0.015) + fixedFee;
    const totalAmount = amountInSmallestUnit + charge;

    console.log(`Total amount: ${totalAmount} ${currency} (${totalAmount / 100} ${currency})`);

    // Check if Paystack is available
    if (!window.PaystackPop) {
      toast.error("Paystack is not loaded. Please refresh the page.");
      setIsProcessing(false);
      return;
    }

    try {
      const paystack = window.PaystackPop.setup({
        key: PAYMENT_PK,
        email: user?.email || "user@example.com",
        amount: totalAmount,
        currency: currency,
        ref: `HANG-${Date.now()}-${Math.floor(Math.random() * 1000000)}`,
        callback: function (response) {
          console.log("Payment successful:", response);
          toast.success(`Payment successful! Reference: ${response.reference}`);
          closePopup();
          setTimeout(() => {
            navigate("/CreateLiveEvent");
            window.scrollTo(0, 0);
          }, 2000);
        },
        onClose: function () {
          console.log("Payment window closed");
          toast.info("Payment window closed");
          setIsProcessing(false);
        },
      });
      paystack.openIframe();
    } catch (error) {
      console.error("Payment error:", error);
      toast.error("Failed to initialize payment. Please try again.");
      setIsProcessing(false);
    }
  };

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center bg-white overflow-x-hidden">
      {/* Hero Section */}
      <motion.div 
        className="relative w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="relative w-full h-[300px] md:h-[450px] lg:h-[600px]">
          <img
            src={banner2}
            alt="Live Streaming"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>

          <motion.div 
            className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4 md:px-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <motion.h2 
              className="text-4xl md:text-7xl font-bold leading-tight"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              Reach 8M+ <br /> with Hangout Ads
            </motion.h2>
        
            <motion.p 
              className="mt-4 text-lg md:text-xl max-w-xl text-gray-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
            >
              Promote your events with sponsored listings on top spots across Hangout
            </motion.p>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.scrollBy(0, 600)}
              className="mt-8 bg-orange-600 hover:bg-orange-700 px-8 py-4 text-lg font-semibold rounded-lg shadow-lg flex items-center transition-all duration-300"
            >
              Get Started Now
              <TrendingUpIcon className="ml-2" />
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Currency Info Banner - Shows user's detected currency */}
      {!loading && (
        <motion.div 
          className="w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white py-3 px-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <PublicIcon className="text-blue-200" />
              <span className="font-medium">
                {userCountryFlag} We detected you're in <strong>{countryName}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2 bg-blue-700/50 px-4 py-1 rounded-full">
              <span className="text-sm">💳 Paying in</span>
              <span className="font-bold text-lg">{currencySymbol} {userCurrency}</span>
              <span className="text-xs text-blue-200">
                (1 USD ≈ {currencySymbol}{exchangeRate.toFixed(2)})
              </span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Info Section */}
      <motion.div 
        className="mx-auto px-6 py-16 bg-white max-w-7xl"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight"
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
          >
            Reach More People, Get More Bookings
          </motion.h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-6">
            Want your event to stand out? With <span className="font-semibold text-orange-600">Hangout Ads</span>, you can feature your listings in the most visible places — including search results, homepage banners, category highlights, and more.
          </p>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-6">
            <strong>Geo-target your audience</strong> in 90+ cities across the US, UK, Canada, Australia, and Africa to reach the right people at the right time.
          </p>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8">
            Whether you're hosting a party, conference, or family hangout, our powerful ad tools ensure more eyes on your event and more attendees through the door.
          </p>
          <div className="w-24 h-1 bg-orange-500 mx-auto"></div>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {[
            { icon: AccountTreeIcon, title: "Featured Listings", desc: "Appear at the top of search results and get discovered first by attendees looking for events like yours." },
            { icon: SendToMobileIcon, title: "Mobile + Web Visibility", desc: "Your event gets featured across Hangout's web platform and mobile apps, boosting your impressions and RSVPs." },
            { icon: OfflinePinIcon, title: "Real Results", desc: "Events promoted with Hangout Ads see up to 30% more attendance compared to unlisted ones." }
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className="border border-gray-200 rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 bg-white"
            >
              <item.icon style={{ fontSize: 60 }} className="text-orange-500 mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Results Section */}
      <motion.div 
        className="bg-white py-16 px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center max-w-7xl"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <motion.div>
          <motion.h2 
            className="text-4xl font-extrabold text-gray-900 mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            GET BETTER RESULTS
          </motion.h2>
          <p className="text-gray-600 mb-8 text-lg">See your ads perform better on the best event marketing platform</p>

          <div className="space-y-8">
            {[
              { title: "Drive more clicks", desc: "Boost visibility and engagement for your events with Hangout Ads. Our platform is designed to help you reach the right audience at the right time—resulting in up to 30% higher click-through rates compared to traditional Facebook Ads*." },
              { title: "Set campaign goals", desc: "Pick a goal for your ad, like maximizing your reach or driving more clicks to your event, and our platform will automatically optimize for the best results." },
              { title: "Make the most of your ad budget", desc: "The effective cost per click (eCPC) is now over 30% cheaper. Our smart ad system changes bid prices in real-time to help you get the best value for your ads." }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ x: 10 }}
              >
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <CheckCircleIcon className="text-orange-500 mr-2" />
                  {item.title}
                </h3>
                <p className="text-gray-700 ml-8">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <img
            src="https://eventbrite-s3.s3.us-east-1.amazonaws.com/marketing/landingpages/assets/2025/rebrand/l/eventbrite-ads/a--sq-img--00.png"
            alt="Event"
            className="rounded-xl object-cover w-full h-full shadow-2xl"
          />
        </motion.div>
      </motion.div>

      {/* Pricing Section */}
      <motion.div 
        className="max-w-7xl mx-auto p-6 md:p-12 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl mb-20"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2 
          className="text-4xl text-center font-extrabold text-gray-900 mb-4"
          initial={{ scale: 0.9 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
        >
          Kickstart Your Campaign with an Exclusive Offer
        </motion.h2>

        <p className="text-gray-700 text-center max-w-2xl mx-auto mb-8 text-lg">
          Select a plan that fits your goals and budget. Launch your first ad campaign and unlock bonus credits when you hit the spend target—fueling even more growth.
          <span className="text-sm block text-gray-500 mt-2 italic">*Terms and conditions apply.</span>
        </p>

        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-orange-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading pricing information...</p>
          </div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {['Basic', 'Premium'].map((plan) => {
              const details = getPlanDetails(plan);
              const isPremium = plan === 'Premium';
              const localAmount = details.localAmount;
              const usdAmount = details.usdAmount;
              
              return (
                <motion.div
                  key={plan}
                  variants={fadeInUp}
                  whileHover={{ y: -15, transition: { duration: 0.3 } }}
                  className={`border-2 rounded-2xl p-8 transition-all duration-300 relative ${
                    isPremium 
                      ? 'border-orange-500 bg-gradient-to-br from-white to-orange-50 shadow-2xl' 
                      : 'border-gray-200 bg-white shadow-lg hover:shadow-2xl'
                  }`}
                >
                  {isPremium && (
                    <span className="absolute -top-3 right-8 bg-orange-500 text-white text-sm font-bold py-1 px-4 rounded-full uppercase tracking-wide shadow-lg">
                      Best Value
                    </span>
                  )}
                  
                  <div className="text-center mb-6">
                    <span className="block text-sm text-gray-500 tracking-widest uppercase mb-1">
                      {details.name}
                    </span>
                    <span className="block text-5xl font-bold text-orange-600">
                      {formatWithSymbol(localAmount, currencySymbol, userCurrency)}
                    </span>
                    <div className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                      ≈ ${usdAmount} USD
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      💳 Pay in {userCurrency} ({userCountryFlag} {countryName})
                    </p>
                  </div>

                  <p className="text-gray-600 text-center text-sm mb-4">
                    {details.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <LocalOfferIcon className="text-orange-500 mr-2" />
                      What's included:
                    </h4>
                    <ul className="space-y-2">
                      {details.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start text-gray-600 text-sm">
                          <CheckCircleIcon className="text-green-500 mr-2 text-sm mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-blue-50 p-3 rounded-lg mb-6">
                    <p className="text-sm text-blue-800 flex items-start">
                      <PeopleIcon className="text-blue-600 mr-2" />
                      <span>{details.bonus}</span>
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => openPopup(plan)}
                    className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                      isPremium
                        ? 'bg-orange-600 text-white hover:bg-orange-700 shadow-lg hover:shadow-xl'
                        : 'bg-gray-800 text-white hover:bg-gray-900'
                    }`}
                  >
                    <PaymentIcon style={{ fontSize: 20 }} />
                    {user ? `Pay ${formatWithSymbol(localAmount, currencySymbol)}` : 'Login to Proceed'}
                  </motion.button>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </motion.div>

      <Partners />
      <div className="mt-10"></div>

      {/* Payment Popup */}
      <AnimatePresence>
        {isPopupOpen && selectedPlan && (
          <motion.div 
            className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePopup}
          >
            <motion.div 
              className="bg-white rounded-2xl p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto relative"
              initial={{ scale: 0.8, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closePopup}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <CloseIcon />
              </button>

              <div className="mb-4">
                <h2 className="text-2xl font-bold text-gray-900">
                  Confirm Your Payment
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {userCountryFlag} Paying in {userCurrency} ({countryName})
                </p>
              </div>

              {(() => {
                const details = getPlanDetails(selectedPlan);
                const localAmount = details.localAmount;
                const usdAmount = details.usdAmount;
                
                return (
                  <>
                    <div className="bg-orange-50 p-6 rounded-xl mb-6">
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">
                        {details.name}
                      </h3>
                      <p className="text-3xl font-bold text-orange-600">
                        {formatWithSymbol(localAmount, currencySymbol)}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        ≈ ${usdAmount} USD
                      </p>
                      <p className="text-sm text-green-600 mt-1 font-medium">
                        ✅ Payment via Paystack ({userCurrency})
                      </p>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        What's included with this payment?
                      </h3>
                      <ul className="space-y-1">
                        {details.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start text-gray-600">
                            <CheckCircleIcon className="text-green-500 mr-2 text-sm mt-0.5" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-xl mb-6">
                      <h3 className="text-lg font-semibold text-blue-800 mb-1">
                        💳 Payment Details
                      </h3>
                      <ul className="text-blue-700 text-sm space-y-1">
                        <li>• Payment Gateway: <strong>Paystack</strong></li>
                        <li>• Currency: <strong>{userCurrency}</strong></li>
                        <li>• Your Location: {userCountryFlag} <strong>{countryName}</strong></li>
                        <li>• Secure SSL encrypted transaction</li>
                        <li>• Supports all major cards (Visa, Mastercard, Verve)</li>
                        {userCurrency === "NGN" && (
                          <li>• Local payment methods: Bank Transfer, USSD, QR Code</li>
                        )}
                      </ul>
                    </div>

                    <div className="bg-yellow-50 p-4 rounded-xl mb-6">
                      <h3 className="text-lg font-semibold text-yellow-800 mb-1">
                        💱 Currency Information
                      </h3>
                      <p className="text-yellow-700 text-sm">
                        You are paying in <strong>{userCurrency}</strong> at the current exchange rate:
                        <br />
                        1 USD = {currencySymbol}{exchangeRate.toFixed(2)} {userCurrency}
                      </p>
                    </div>

                    <div className="bg-green-50 p-4 rounded-xl mb-6">
                      <h3 className="text-lg font-semibold text-green-800 mb-1">
                        What happens after payment?
                      </h3>
                      <p className="text-green-700 text-sm">
                        Your event will go live immediately. You'll receive a confirmation email with instructions to manage and track your event's performance.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                      <button
                        onClick={closePopup}
                        className="px-8 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-200"
                        disabled={isProcessing}
                      >
                        Cancel
                      </button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handlePayment(selectedPlan)}
                        disabled={isProcessing}
                        className={`px-8 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg flex items-center gap-2 ${
                          isProcessing 
                            ? 'bg-gray-400 cursor-not-allowed' 
                            : 'bg-orange-600 text-white hover:bg-orange-700'
                        }`}
                      >
                        {isProcessing ? (
                          <>
                            <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                            Processing...
                          </>
                        ) : (
                          <>
                            <PaymentIcon />
                            Pay {formatWithSymbol(localAmount, currencySymbol)} via Paystack
                          </>
                        )}
                      </motion.button>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Login Required Dialog */}
      <Dialog open={openPopupLogin} onClose={handleClosePopup}>
        <DialogTitle className="text-2xl font-bold text-gray-800">
          Login Required
        </DialogTitle>
        <DialogContent>
          <p className="text-gray-600">
            Please log in to continue with the payment process and unlock all features.
          </p>
        </DialogContent>
        <DialogActions className="p-4">
          <Button onClick={handleClosePopup} variant="contained" color="primary">
            Login Now
          </Button>
          <Button onClick={() => setOpenPopup(false)} color="secondary">
            Cancel
          </Button>
        </DialogActions>
      </Dialog>

      <ToastContainer position="top-right" autoClose={5000} />
    </div>
  );
};

export default AdsSub;

