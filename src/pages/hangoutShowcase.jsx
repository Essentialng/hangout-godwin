// // import React, { useEffect, useState } from "react";
// // import FunPlace from "../components/funPlaces2";
// // import Hotel from "../assets/ecohotel.png";
// // import Interior from "../assets/857e0757f11a5dae20e7c6572885f2a5.png";
// // import Dining from "../assets/1300d4d6c8ad7b571d091064b86f3b53.png";
// // import Lounge from "../assets/383aaf179876b8c6cb3cd4d15c0ba478.png";
// // import Bed from "../assets/icons/bed.png";
// // import { motion } from "framer-motion";
// // import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
// // import CloseIcon from "@mui/icons-material/Close";
// // import Images from "../assets/maxresdefault.jpg";
// // import { useNavigate } from "react-router-dom";
// // import axios from "axios";
// // import { API_ROUTE } from "../ApisConf/api_config";


  
// // const Showcase = () => {
// //   const [isModalOpen, setIsModalOpen] = useState(false);
// //   const navigate = useNavigate();
// //  const [loading, setLoading] = useState(false);
// //   const redirect = () => {
// //     navigate('/HangoutPlaces');
// //   }

// //   const [events, setEvents] = useState([]);
          
      
// //           useEffect(() => {
// //             const token = localStorage.getItem('auth_token')
// //             axios.get(`${API_ROUTE}live-events/`, {
// //                 headers: {
// //                     Authorization: `Token ${token}`, 
// //                 },
// //             })
// //             .then(response => {
// //                 setEvents(response.data);
// //                 setLoading(false);
// //             })
// //             .catch(error => {
// //                 console.error("Error fetching live events:", error);
// //                 setLoading(false);
// //             });
// //         }, []);
// //   return (
// //     <div className="bg-white min-h-screen text-gray-900">
      
      
// //       <section className="flex flex-col md:flex-row items-center justify-between px-4 md:px-20 py-16 bg-white">
  
// //   <div className="md:w-1/2 text-left space-y-6">
// //     <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
// //       Where All The Fun <span className="text-orange-600">Memories Begin</span>
// //     </h1>
// //     <ul className="space-y-4 text-gray-700">
// //       {[
// //         "Discover top-rated hangout spots near you",
// //         "Join a growing community of fun-seekers",
// //         "Easily connect with businesses for reservations",
// //       ].map((item, index) => (
// //         <motion.li
// //           key={index}
// //           initial={{ opacity: 0, x: -20 }}
// //           animate={{ opacity: 1, x: 0 }}
// //           transition={{ delay: index * 0.2 }}
// //           className="flex items-center space-x-3 text-base md:text-lg"
// //         >
// //           <span className="text-red-600 text-xl">✔</span>
// //           <span>{item}</span>
// //         </motion.li>
// //       ))}
// //     </ul>
// //     <motion.button
// //       onClick={redirect}
// //       whileHover={{ scale: 1.05 }}
// //       className="bg-red-600 cursor-pointer text-white px-6 py-3 md:px-8 md:py-4 rounded-lg font-bold shadow-lg hover:bg-red-700 transition"
// //     >
// //       Explore Place <ArrowForwardIosIcon />
// //     </motion.button>
// //   </div>

// //   {/* Right Section */}
// //   <div className="md:w-1/2 relative mt-10 md:mt-0 flex justify-center">
// //     <div className="relative w-full max-w-[650px] h-[350px] md:h-[600px] rounded-lg overflow-hidden shadow-xl">
// //       <img
// //         src={Images}
// //         alt="People Enjoying Hangout"
// //         className="rounded-lg w-full h-full object-cover"
// //       />
// //     </div>
// //   </div>
// // </section>



// //       {/* Categories Section */}
// //       <FunPlace />

// //       {/* Latest Events Media */}
// //       <section className="px-10 py-10">
// //         <h2 className="text-3xl font-bold text-gray-800 mb-10">Latest Events Media</h2>
// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
// //               {events.map(event => (
// //                   <div key={event.id} className="border border-gray-300 rounded-lg overflow-hidden shadow-lg  ">
// //                       <img src={event.image} alt={event.event_title} className="w-full h-48 object-cover" />
// //                       <div className="p-5">
// //                       <h2 className="text-lg font-semibold mt-2">{event.event_title}</h2>
                     
// //                       <p className="text-sm text-gray-500 mt-1">Location: {event.location}</p>
// //                       <p className="text-sm text-gray-500">Date: {new Date(event.event_date_time).toLocaleString()}</p>
// //                       <p className="text-sm text-gray-700 mt-2">{event.about.slice(0,100)+ '...'}</p>
                      
// //                       <button
// //                         className="mt-6 bg-orange-600 text-white cursor-pointer hover:bg-orange-700 p-3 mx-auto font-semibold rounded-lg shadow-lg flex items-center transition-transform transform hover:scale-105"
// //                         onClick={() => navigate(`/LiveEventDetails/${event.slug}`)}
// //                       >
// //                         View Event
// //                       </button>
// //                       </div>
// //                   </div>
// //               ))}
// //           </div>
// //       </section>
// //     </div>
// //   );
// // };

// // export default Showcase;
// import React, { useEffect, useState } from "react";
// import FunPlace from "../components/funPlaces2";
// import Images from "../assets/maxresdefault.jpg";
// import { motion } from "framer-motion";
// import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { API_ROUTE } from "../ApisConf/api_config";
// import {
//   MapPin,
//   CalendarDays,
//   Sparkles,
//   Users,
//   Compass,
//   ArrowRight,
//   LayoutGrid,
// } from "lucide-react";

// const Showcase = () => {
//   const navigate = useNavigate();
//   const [events, setEvents] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem("auth_token");
//     axios
//       .get(`${API_ROUTE}/live-events/`, {
//         headers: { Authorization: `Token ${token}` },
//       })
//       .then((response) => {
//         setEvents(Array.isArray(response.data) ? response.data : []);
//       })
//       .catch((error) => {
//         console.error("Error fetching live events:", error);
//       })
//       .finally(() => setLoading(false));
//   }, []);

//   const redirect = () => navigate("/HangoutPlaces");

//   const formatDate = (iso) => {
//     if (!iso) return "";
//     try {
//       return new Date(iso).toLocaleString(undefined, {
//         weekday: "short",
//         month: "short",
//         day: "numeric",
//         hour: "numeric",
//         minute: "2-digit",
//       });
//     } catch {
//       return iso;
//     }
//   };

//   return (
//     <div className="bg-white text-gray-900">
//       {/* ================= HERO ================= */}
//       <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-red-50">
//         <div className="absolute -top-24 -left-24 w-96 h-96 bg-orange-200/40 rounded-full blur-3xl" />
//         <div className="absolute -bottom-32 -right-32 w-[28rem] h-[28rem] bg-red-200/40 rounded-full blur-3xl" />

//         <div className="relative max-w-7xl mx-auto px-4 md:px-10 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.7 }}
//             className="md:w-1/2 space-y-6"
//           >
//             <div className="inline-flex items-center gap-2 bg-white shadow-sm border border-orange-100 text-orange-600 text-xs font-semibold px-3 py-1.5 rounded-full">
//               <Sparkles size={14} />
//               Discover • Connect • Repeat
//             </div>

//             <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-gray-900">
//               Where All The Fun{" "}
//               <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
//                 Memories Begin
//               </span>
//             </h1>

//             <p className="text-gray-600 text-base md:text-lg max-w-xl">
//               Find the best hangout spots around you, meet people who love the
//               same vibe, and turn ordinary evenings into stories worth telling.
//             </p>

//             <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
//               {[
//                 { icon: <Compass size={18} />, label: "Top-rated spots near you" },
//                 { icon: <Users size={18} />, label: "Vibrant fun-seeking community" },
//                 { icon: <Sparkles size={18} />, label: "Easy reservations & chat" },
//               ].map((item, i) => (
//                 <motion.li
//                   key={i}
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 0.15 + i * 0.1 }}
//                   className="flex items-start gap-2 bg-white/70 backdrop-blur-sm border border-orange-100 rounded-xl px-3 py-3 text-sm text-gray-700 shadow-sm"
//                 >
//                   <span className="text-orange-500 mt-0.5 shrink-0">{item.icon}</span>
//                   <span>{item.label}</span>
//                 </motion.li>
//               ))}
//             </ul>

//             <div className="flex items-center gap-3 pt-2 flex-wrap">
//               <motion.button
//                 onClick={redirect}
//                 whileHover={{ scale: 1.04 }}
//                 whileTap={{ scale: 0.97 }}
//                 className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-red-600/20 transition"
//               >
//                 Explore Places
//                 <ArrowForwardIosIcon style={{ fontSize: 16 }} />
//               </motion.button>
//               <button
//                 onClick={() => {
//                   document
//                     .getElementById("events-section")
//                     ?.scrollIntoView({ behavior: "smooth" });
//                 }}
//                 className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-gray-700 border border-gray-200 hover:bg-gray-50 transition"
//               >
//                 See Events
//                 <ArrowRight size={16} />
//               </button>
//             </div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, scale: 0.95 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 0.8 }}
//             className="md:w-1/2 relative w-full max-w-[640px]"
//           >
//             <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5">
//               <img
//                 src={Images}
//                 alt="People Enjoying Hangout"
//                 className="w-full h-[320px] md:h-[520px] object-cover"
//               />
//               <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
//             </div>

//             <motion.div
//               animate={{ y: [0, -8, 0] }}
//               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//               className="absolute -bottom-6 left-6 md:left-10 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 border border-gray-100"
//             >
//               <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
//                 <Sparkles size={18} />
//               </div>
//               <div>
//                 <p className="text-xs text-gray-500">Loved by</p>
//                 <p className="text-sm font-bold text-gray-900">10,000+ fun-seekers</p>
//               </div>
//             </motion.div>
//           </motion.div>
//         </div>
//       </section>

//       {/* ================= CATEGORIES SECTION (PRO HEADER) ================= */}
//       <section className="bg-white">
//         <div className="max-w-7xl mx-auto px-4 md:px-10 pt-16 pb-4">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.5 }}
//             className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
//           >
//             <div className="max-w-2xl">
//               <div className="inline-flex items-center gap-2 bg-orange-50 text-orange-600 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-3">
//                 <LayoutGrid size={14} />
//                 Browse by Category
//               </div>
//               <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
//                 Explore Our Curated{" "}
//                 <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
//                   Hangout Categories
//                 </span>
//               </h2>
//               <p className="text-gray-600 mt-3 text-base md:text-lg">
//                 From cozy lounges and rooftop bars to family-friendly parks and
//                 late-night eats — pick a vibe and we'll show you the best spots.
//               </p>
//               <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mt-4" />
//             </div>

//             <button
//               onClick={redirect}
//               className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:text-orange-700 transition whitespace-nowrap"
//             >
//               View all places <ArrowRight size={16} />
//             </button>
//           </motion.div>
//         </div>

//         {/* The categories component itself */}
//         <FunPlace />
//       </section>

//       {/* ================= EVENTS SECTION ================= */}
//       <section
//         id="events-section"
//         className="px-4 md:px-10 py-16 bg-gradient-to-b from-white to-orange-50/40"
//       >
//         <div className="max-w-7xl mx-auto">
//           {/* Pro section header */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ duration: 0.5 }}
//             className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10"
//           >
//             <div className="max-w-2xl">
//               <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-3">
//                 <Sparkles size={14} />
//                 Happening Now
//               </div>
//               <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
//                 Upcoming Events &{" "}
//                 <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
//                   Live Experiences
//                 </span>
//               </h2>
//               <p className="text-gray-600 mt-3 text-base md:text-lg">
//                 Don't miss out — here's what's hot in your city this week. Tap
//                 any card to see the full event details and reserve your spot.
//               </p>
//               <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mt-4" />
//             </div>
//             <button
//               onClick={() => navigate("/LiveEvents")}
//               className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:text-orange-700 transition whitespace-nowrap"
//             >
//               View all events <ArrowRight size={16} />
//             </button>
//           </motion.div>

//           {/* Loading skeletons */}
//           {loading && (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//               {[...Array(4)].map((_, i) => (
//                 <div
//                   key={i}
//                   className="rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100 animate-pulse"
//                 >
//                   <div className="h-48 bg-gray-200" />
//                   <div className="p-5 space-y-3">
//                     <div className="h-4 bg-gray-200 rounded w-3/4" />
//                     <div className="h-3 bg-gray-100 rounded w-1/2" />
//                     <div className="h-3 bg-gray-100 rounded w-2/3" />
//                     <div className="h-8 bg-gray-100 rounded w-full mt-4" />
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}

//           {/* Empty state */}
//           {!loading && events.length === 0 && (
//             <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
//               <CalendarDays size={56} className="mx-auto text-gray-300 mb-3" />
//               <h3 className="text-lg font-semibold text-gray-700">No events yet</h3>
//               <p className="text-gray-500 text-sm mt-1">
//                 Check back soon — something fun is cooking.
//               </p>
//             </div>
//           )}

//           {/* Event cards */}
//           {!loading && events.length > 0 && (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//               {events.map((event, index) => {
//                 const categoryLabel =
//                   event.category && typeof event.category === "object"
//                     ? event.category.name
//                     : event.category;

//                 const aboutSnippet = event.about ? event.about.slice(0, 100) : "";
//                 const aboutHasMore = event.about && event.about.length > 100;

//                 return (
//                   <motion.div
//                     key={event.id}
//                     initial={{ opacity: 0, y: 30 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ delay: index * 0.05, duration: 0.5 }}
//                     whileHover={{ y: -6 }}
//                     onClick={() => navigate(`/LiveEventDetails/${event.slug}`)}
//                     className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 cursor-pointer flex flex-col"
//                   >
//                     <div className="relative h-48 overflow-hidden">
//                       <img
//                         src={event.image}
//                         alt={event.event_title}
//                         className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
//                         onError={(e) => {
//                           e.target.src =
//                             "https://via.placeholder.com/600x400?text=Event";
//                         }}
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

//                       {categoryLabel && (
//                         <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
//                           {categoryLabel}
//                         </span>
//                       )}

//                       <span className="absolute bottom-3 left-3 text-white text-xs font-semibold flex items-center gap-1">
//                         <Sparkles size={12} /> Live Event
//                       </span>
//                     </div>

//                     <div className="p-5 flex flex-col flex-1">
//                       <h3 className="text-base font-bold text-gray-900 leading-snug line-clamp-2 group-hover:text-orange-600 transition">
//                         {event.event_title}
//                       </h3>

//                       <div className="mt-3 space-y-1.5 text-sm text-gray-600">
//                         <div className="flex items-center gap-1.5">
//                           <MapPin size={14} className="text-orange-500 shrink-0" />
//                           <span className="truncate">{event.location}</span>
//                         </div>
//                         <div className="flex items-center gap-1.5">
//                           <CalendarDays
//                             size={14}
//                             className="text-orange-500 shrink-0"
//                           />
//                           <span>{formatDate(event.event_date_time)}</span>
//                         </div>
//                       </div>

//                       <p className="text-sm text-gray-500 mt-3 line-clamp-2">
//                         {aboutSnippet || "Join us for a great time."}
//                         {aboutHasMore ? "..." : ""}
//                       </p>

//                       <button
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           navigate(`/LiveEventDetails/${event.slug}`);
//                         }}
//                         className="mt-auto pt-4 w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-2.5 rounded-xl shadow-md transition flex items-center justify-center gap-2"
//                       >
//                         View Event <ArrowRight size={16} />
//                       </button>
//                     </div>
//                   </motion.div>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Showcase;

import React, { useEffect, useState } from "react";
import EventsHero from "../assets/maxresdefault.jpg";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_ROUTE } from "../ApisConf/api_config";
import {
  MapPin,
  CalendarDays,
  Sparkles,
  Users,
  Ticket,
  ArrowRight,
  Filter,
  Search,
} from "lucide-react";

const Showcase = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    axios
      .get(`${API_ROUTE}/live-events/`, {
        headers: { Authorization: `Token ${token}` },
      })
      .then((res) => {
        setEvents(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => console.error("Error fetching live events:", err))
      .finally(() => setLoading(false));
  }, []);

  const formatDate = (iso) => {
    if (!iso) return "";
    try {
      return new Date(iso).toLocaleString(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      });
    } catch {
      return iso;
    }
  };

  const filteredEvents = events.filter((e) => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    return (
      e.event_title?.toLowerCase().includes(q) ||
      e.location?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-white text-gray-900">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-red-50">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-orange-200/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-[28rem] h-[28rem] bg-red-200/40 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 md:px-10 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="md:w-1/2 space-y-6"
          >
            <div className="inline-flex items-center gap-2 bg-white shadow-sm border border-orange-100 text-orange-600 text-xs font-semibold px-3 py-1.5 rounded-full">
              <Ticket size={14} />
              Live Events • Reservations • Experiences
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-gray-900">
              Discover{" "}
              <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                Unforgettable Events
              </span>{" "}
              Near You
            </h1>

            <p className="text-gray-600 text-base md:text-lg max-w-xl">
              From live music and food festivals to networking nights and
              pop-ups — find the events worth leaving the house for. Tap any
              card to reserve your spot.
            </p>

            <div className="flex items-center gap-3 pt-2 flex-wrap">
              <motion.button
                onClick={() =>
                  document
                    .getElementById("events-section")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-red-600/20 transition"
              >
                Browse Events
                <ArrowRight size={16} />
              </motion.button>
              <button
                onClick={() => navigate("/HangoutPlaces")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-gray-700 border border-gray-200 hover:bg-gray-50 transition"
              >
                Explore Hangout Places
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="flex items-center gap-6 pt-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-orange-500" />
                <span>10,000+ attendees</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-orange-500" />
                <span>Curated weekly</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2 relative w-full max-w-[640px]"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5">
              <img
                src={EventsHero}
                alt="Live events"
                className="w-full h-[320px] md:h-[520px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 left-6 md:left-10 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 border border-gray-100"
            >
              <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                <Ticket size={18} />
              </div>
              <div>
                <p className="text-xs text-gray-500">This week</p>
                <p className="text-sm font-bold text-gray-900">
                  {loading ? "..." : `${events.length} live events`}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= EVENTS LIST ================= */}
      <section
        id="events-section"
        className="px-4 md:px-10 py-16 bg-gradient-to-b from-white to-orange-50/40"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8"
          >
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-3">
                <Sparkles size={14} />
                Happening Now
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                All Upcoming{" "}
                <span className="bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                  Live Events
                </span>
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mt-4" />
            </div>
          </motion.div>

          {/* Search bar */}
          <div className="mb-8 flex items-center gap-3 bg-white rounded-xl border border-gray-200 px-4 py-2.5 shadow-sm max-w-md">
            <Search size={18} className="text-gray-400" />
            <input
              type="text"
              placeholder="Search by event name or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 outline-none text-sm text-gray-700 placeholder-gray-400"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="text-xs text-orange-600 font-semibold hover:underline"
              >
                Clear
              </button>
            )}
          </div>

          {/* Skeleton */}
          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100 animate-pulse"
                >
                  <div className="h-48 bg-gray-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-100 rounded w-1/2" />
                    <div className="h-3 bg-gray-100 rounded w-2/3" />
                    <div className="h-8 bg-gray-100 rounded w-full mt-4" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Empty */}
          {!loading && filteredEvents.length === 0 && (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
              <CalendarDays size={56} className="mx-auto text-gray-300 mb-3" />
              <h3 className="text-lg font-semibold text-gray-700">
                {searchTerm ? "No events match your search" : "No events yet"}
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                {searchTerm
                  ? "Try a different keyword or clear the search."
                  : "Check back soon — something fun is cooking."}
              </p>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="mt-4 px-5 py-2 bg-orange-500 text-white rounded-lg font-semibold hover:bg-orange-600 transition"
                >
                  Clear search
                </button>
              )}
            </div>
          )}

          {/* Events grid */}
          {!loading && filteredEvents.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredEvents.map((event, index) => {
                const categoryLabel =
                  event.category && typeof event.category === "object"
                    ? event.category.name
                    : event.category;
                const aboutSnippet = event.about ? event.about.slice(0, 100) : "";
                const aboutHasMore = event.about && event.about.length > 100;

                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.04, duration: 0.4 }}
                    whileHover={{ y: -6 }}
                    onClick={() => navigate(`/LiveEventDetails/${event.slug}`)}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 cursor-pointer flex flex-col"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={event.image}
                        alt={event.event_title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        onError={(e) => {
                          e.target.src =
                            "https://via.placeholder.com/600x400?text=Event";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                      {categoryLabel && (
                        <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
                          {categoryLabel}
                        </span>
                      )}

                      <span className="absolute bottom-3 left-3 text-white text-xs font-semibold flex items-center gap-1">
                        <Sparkles size={12} /> Live Event
                      </span>
                    </div>

                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="text-base font-bold text-gray-900 leading-snug line-clamp-2 group-hover:text-orange-600 transition">
                        {event.event_title}
                      </h3>

                      <div className="mt-3 space-y-1.5 text-sm text-gray-600">
                        <div className="flex items-center gap-1.5">
                          <MapPin size={14} className="text-orange-500 shrink-0" />
                          <span className="truncate">{event.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CalendarDays
                            size={14}
                            className="text-orange-500 shrink-0"
                          />
                          <span>{formatDate(event.event_date_time)}</span>
                        </div>
                      </div>

                      <p className="text-sm text-gray-500 mt-3 line-clamp-2">
                        {aboutSnippet || "Join us for a great time."}
                        {aboutHasMore ? "..." : ""}
                      </p>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/LiveEventDetails/${event.slug}`);
                        }}
                        className="mt-auto pt-4 w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-semibold py-2.5 rounded-xl shadow-md transition flex items-center justify-center gap-2"
                      >
                        View Event <ArrowRight size={16} />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Showcase;
