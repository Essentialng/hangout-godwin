import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { API_ROUTE } from "../ApisConf/api_config";
import { Dialog } from "@headlessui/react";
import { Share, Star, Map } from "@mui/icons-material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import {
  ArrowRight,
  Eye,
  Clock,
  Tag,
  Calendar,
  Globe,
  PlayCircle,
  Sparkles,
} from "lucide-react";

// ✅ Resolves image URLs — handles full S3 URLs, /paths, and relative paths
const getImageUrl = (imagePath) => {
  if (!imagePath) return "https://via.placeholder.com/400x300?text=No+Image";
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }
  if (imagePath.startsWith("/")) {
    return `${API_ROUTE}${imagePath}`;
  }
  return `${API_ROUTE}/media/${imagePath}`;
};

// ✅ Format view count → 1.2k, 198, etc.
const formatViews = (n) => {
  if (!n && n !== 0) return "—";
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return `${n}`;
};

// ✅ Format a date string → "Mar 2025"
const formatDate = (iso) => {
  if (!iso) return null;
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  } catch {
    return null;
  }
};

export default function Hangout() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [placeData, setPlacesData] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [places, setCategories] = useState([]);

  useEffect(() => {
    if (!slug) {
      console.warn("Slug not available");
      setLoading(false);
      return;
    }

    const fetchRequest = async () => {
      try {
        const response = await axios.get(`${API_ROUTE}/hangout-places/`);
        if (response.status === 200 || response.status === 201) {
          const allPlaces = response.data;
          const baseSlug = slug.split("-")[0];
          const filteredPlaces = allPlaces.filter((place) =>
            place.slug.startsWith(baseSlug)
          );
          setPlacesData(filteredPlaces);
        }
      } catch (error) {
        console.log("Error fetching data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRequest();
  }, [slug]);

  const fetchHangoutPlaces = async () => {
    try {
      const response = await axios.get(`${API_ROUTE}/hangout-places/`);
      if (response.status === 200 || response.status === 201) {
        let places = response.data;
        places = places.filter((place) => !place.slug.match(/-\d+$/));
        setCategories(places);
      }
    } catch (error) {
      console.log("Error fetching data", error);
    }
  };

  useEffect(() => {
    fetchHangoutPlaces();
  }, []);

  const sharePlace = (place) => {
    const shareUrl = `${window.location.origin}/hangout/${place.slug}`;
    navigator.clipboard.writeText(shareUrl);
    alert("Link copied to clipboard!");
  };

  const openModal = (place) => {
    setSelectedPlace(place);
    setSelectedImage(place.images?.[0]?.image || null);
  };

  const displayTitle = slug
    ? slug.charAt(0).toUpperCase() + slug.slice(1)
    : "Hangout";

  return (
    <div className="bg-[#dee3ed] p-5">
      <h2 className="text-4xl capitalize mt-6 font-bold mb-7 text-gray-800">
        {displayTitle} hangout spots{" "}
        <span style={{ fontSize: 22, color: "grey" }}>
          ({placeData.length})
        </span>
      </h2>

      {/* Category chips */}
      <div className="flex flex-wrap gap-3 cursor-pointer mb-8">
        {places.slice(0, 9).map((data, index) => (
          <span
            key={data.id || index}
            style={{ fontSize: 20 }}
            onClick={() => navigate(`/hangout/${data.slug}`)}
            className="bg-white px-3 py-1 rounded-full font-semibold shadow-md"
          >
            {data.name}
          </span>
        ))}
      </div>

      {loading ? (
        <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-md z-50">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 border-4 border-transparent border-t-yellow-400 border-l-yellow-400 rounded-full animate-[spin_2s_linear_infinite]"></div>
            <p className="text-white text-lg font-medium tracking-wide animate-[pulse_70s_infinite]">
              Loading, please wait...
            </p>
          </div>
        </div>
      ) : (
        <div className="grid max-w-5xl mb-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {placeData.map((place) => {
            const imageCount = place.images?.length || 0;
            const hasVideo = Boolean(place.video_url);
            const dateLabel = formatDate(place.created_at);
            const openingCount = place.opening_hours?.length || 0;

            return (
              <motion.div
                key={place.id}
                whileHover={{ scale: 1.03 }}
                className="bg-white shadow-md rounded-lg overflow-hidden cursor-pointer flex flex-col"
                onClick={() => navigate(`/hangoutOverview/${place.slug}`)}
              >
                {/* ---------- IMAGE + OVERLAYS ---------- */}
                <div className="relative">
                  <img
                    src={getImageUrl(place.images?.[0]?.image)}
                    alt={place.name}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      e.target.src =
                        "https://via.placeholder.com/400x300?text=No+Image";
                    }}
                  />

                  {/* Category badge (top-left) */}
                  {place.category?.name && (
                    <div className="absolute top-2 left-2 bg-yellow-500 text-black text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                      <Tag size={12} />
                      {place.category.name}
                    </div>
                  )}

                  {/* View count (top-right) */}
                  <div className="absolute top-2 right-2 bg-black/70 text-white text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 backdrop-blur-sm">
                    <Eye size={12} />
                    {formatViews(place.view_count)}
                  </div>

                  {/* Video badge (bottom-right) */}
                  {hasVideo && (
                    <div className="absolute bottom-2 right-2 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1 shadow">
                      <PlayCircle size={12} />
                      Video
                    </div>
                  )}

                  {/* Image gallery count (bottom-left) */}
                  {imageCount > 1 && (
                    <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1 backdrop-blur-sm">
                      🖼 {imageCount} photos
                    </div>
                  )}
                </div>

                {/* ---------- BODY ---------- */}
                <div className="p-4 flex flex-col flex-1">
                  {/* Title + rating */}
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-bold text-gray-900 leading-tight">
                      {place.name}
                    </h3>
                    <div className="flex items-center gap-0.5 shrink-0">
                      <Star className="text-yellow-500 !text-[16px]" />
                      <span className="text-sm font-semibold text-gray-700">
                        5.0
                      </span>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-1 text-gray-500 text-xs mt-1">
                    <LocationOnOutlinedIcon style={{ fontSize: 14 }} />
                    <span className="truncate">{place.location || "—"}</span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                    {place.description?.slice(0, 90) || "No description."}
                    {place.description?.length > 90 ? "..." : ""}
                  </p>

                  {/* Meta chips row */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {openingCount > 0 && (
                      <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 text-[11px] font-medium px-2 py-0.5 rounded-full">
                        <Clock size={11} /> {openingCount} hrs listed
                      </span>
                    )}
                    {place.best_times && (
                      <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-[11px] font-medium px-2 py-0.5 rounded-full">
                        <Sparkles size={11} /> Best: {place.best_times}
                      </span>
                    )}
                    {dateLabel && (
                      <span className="inline-flex items-center gap-1 bg-purple-50 text-purple-700 text-[11px] font-medium px-2 py-0.5 rounded-full">
                        <Calendar size={11} /> {dateLabel}
                      </span>
                    )}
                    {(place.website_link_1 || place.website_link_2) && (
                      <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-[11px] font-medium px-2 py-0.5 rounded-full">
                        <Globe size={11} /> Website
                      </span>
                    )}
                  </div>

                  {/* Footer: stars + explore */}
                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
                    <div className="flex items-center space-x-0.5">
                      {[...Array(5)].map((_, i) => (
                        <div key={i}>
                          <Star className="text-yellow-500 !text-[16px]" />
                        </div>
                      ))}
                    </div>
                    <button className="text-orange-500 text-sm font-semibold hover:underline flex items-center">
                      Explore <ArrowRight className="ml-1 h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* ================= POPUP MODAL (enriched) ================= */}
      {selectedPlace && (
        <Dialog open={true} onClose={() => setSelectedPlace(null)}>
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="bg-white p-6 border border-gray-400 rounded-lg shadow-lg max-w-4xl w-full overflow-hidden flex flex-col md:flex-row max-h-[90vh] overflow-y-auto"
            >
              {/* Left: images */}
              <div className="w-full md:w-2/3">
                <img
                  src={getImageUrl(selectedImage)}
                  alt={selectedPlace.name}
                  className="w-full h-72 md:h-96 object-cover rounded-lg"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/800x600?text=No+Image";
                  }}
                />
                <hr className="mt-5 text-gray-200" />
                <div className="flex gap-2 p-2 overflow-x-auto">
                  {selectedPlace.images?.map((img, index) => (
                    <img
                      key={index}
                      src={getImageUrl(img.image)}
                      alt={`Thumbnail ${index + 1}`}
                      className={`w-20 h-20 object-cover rounded-md cursor-pointer hover:opacity-80 ${
                        selectedImage === img.image
                          ? "ring-2 ring-yellow-500"
                          : ""
                      }`}
                      onClick={() => setSelectedImage(img.image)}
                    />
                  ))}
                </div>
              </div>

              {/* Right: details */}
              <div className="w-full md:w-1/3 md:pl-6 p-2 md:p-0 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {selectedPlace.name}
                  </h2>

                  {/* Meta row */}
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="inline-flex items-center gap-1 text-xs bg-black/80 text-white px-2 py-1 rounded-full">
                      <Eye size={12} /> {formatViews(selectedPlace.view_count)} views
                    </span>
                    {selectedPlace.category?.name && (
                      <span className="inline-flex items-center gap-1 text-xs bg-yellow-500 text-black px-2 py-1 rounded-full font-semibold">
                        <Tag size={12} /> {selectedPlace.category.name}
                      </span>
                    )}
                  </div>

                  <p className="text-gray-600 mt-3 text-sm leading-relaxed">
                    {selectedPlace.description || "No description available."}
                  </p>

                  <p className="text-gray-500 mt-2 text-sm flex items-center gap-1">
                    <LocationOnOutlinedIcon style={{ fontSize: 16 }} />
                    {selectedPlace.location}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center mt-2">
                    <h1 className="text-3xl font-bold text-gray-500 mr-1">5</h1>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="text-yellow-500" />
                    ))}
                  </div>

                  {/* Extra detail grid */}
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-gray-600">
                    {selectedPlace.best_times && (
                      <div className="bg-blue-50 rounded-md p-2">
                        <div className="font-semibold text-blue-700 flex items-center gap-1">
                          <Sparkles size={12} /> Best Time
                        </div>
                        <div>{selectedPlace.best_times}</div>
                      </div>
                    )}
                    {formatDate(selectedPlace.created_at) && (
                      <div className="bg-purple-50 rounded-md p-2">
                        <div className="font-semibold text-purple-700 flex items-center gap-1">
                          <Calendar size={12} /> Listed
                        </div>
                        <div>{formatDate(selectedPlace.created_at)}</div>
                      </div>
                    )}
                    {selectedPlace.opening_hours?.length > 0 && (
                      <div className="bg-green-50 rounded-md p-2">
                        <div className="font-semibold text-green-700 flex items-center gap-1">
                          <Clock size={12} /> Hours
                        </div>
                        <div>{selectedPlace.opening_hours.length} slots</div>
                      </div>
                    )}
                    {selectedPlace.highlight && (
                      <div className="bg-amber-50 rounded-md p-2">
                        <div className="font-semibold text-amber-700">
                          Highlight
                        </div>
                        <div>{selectedPlace.highlight}</div>
                      </div>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    <button
                      onClick={() =>
                        window.open(
                          `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                            selectedPlace.location
                          )}`,
                          "_blank"
                        )
                      }
                      className="px-4 py-2 bg-green-500 text-white text-sm font-semibold rounded-lg hover:bg-green-600 transition-all flex items-center gap-2"
                    >
                      <Map style={{ fontSize: 16 }} /> View in Map
                    </button>

                    {selectedPlace.video_url && (
                      <a
                        href={selectedPlace.video_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-red-500 text-white text-sm font-semibold rounded-lg hover:bg-red-600 transition-all flex items-center gap-2"
                      >
                        <PlayCircle size={16} /> Watch Video
                      </a>
                    )}

                    {selectedPlace.website_link_1 && (
                      <a
                        href={selectedPlace.website_link_1}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-gray-700 text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition-all flex items-center gap-2"
                      >
                        <Globe size={16} /> Website
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex justify-between mt-4 gap-2">
                  <button
                    onClick={() => sharePlace(selectedPlace)}
                    className="px-4 py-2 bg-blue-500 text-white text-sm font-semibold rounded-lg hover:bg-blue-600 transition-all flex items-center gap-2"
                  >
                    <Share style={{ fontSize: 16 }} /> Share
                  </button>
                  <button
                    onClick={() => setSelectedPlace(null)}
                    className="px-4 py-2 bg-red-500 text-white text-sm font-semibold rounded-lg hover:bg-red-600 transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </Dialog>
      )}
    </div>
  );
}