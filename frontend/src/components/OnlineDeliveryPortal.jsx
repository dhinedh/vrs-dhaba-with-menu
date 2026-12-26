import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Bell,
  SlidersHorizontal,
  ArrowLeft, 
  ShoppingBag,
  ShoppingCart, 
  Plus, 
  Minus, 
  Heart,
  Trash2,
  X, 
  CheckCircle2, 
  Phone, 
  ChevronRight, 
  Sparkles, 
  Navigation, 
  Bike, 
  Home as HomeIcon, 
  Briefcase, 
  UtensilsCrossed, 
  MapPin,
  Send,
  Tag,
  User,
  RotateCcw,
  Copy,
  Check,
  Menu as MenuIcon,
  ShieldCheck,
  Percent,
  Clock,
  AlertCircle,
  Play,
  LayoutGrid,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import heroBg from '../assets/hero-bg.png';

// Verified food photography URLs (Wikimedia Commons authentic Indian dishes + Unsplash CDN fallbacks)
const IMG_CDN = {
  roti: "https://upload.wikimedia.org/wikipedia/commons/4/41/Tandoori_Roti.JPG",
  plainNaan: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Garlic_Naan_and_Plain_Naan.jpg/960px-Garlic_Naan_and_Plain_Naan.jpg",
  garlicNaan: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Garlic_Naan.JPG/960px-Garlic_Naan.JPG",
  butterChicken: "https://upload.wikimedia.org/wikipedia/commons/5/56/Butter_Chicken.jpg",
  chilliChicken: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Chicken_Chili_HR2.jpg/960px-Chicken_Chili_HR2.jpg",
  pepperChicken: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Pepper_chicken.jpg/960px-Pepper_chicken.jpg",
  chettinadChicken: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/CHICKEN_CHETTINAD_-_Mini_Madras_2026-03-13.jpg/960px-CHICKEN_CHETTINAD_-_Mini_Madras_2026-03-13.jpg",
  kadaiChicken: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Kadai_chicken.jpg/960px-Kadai_chicken.jpg",
  chickenMasala: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&auto=format&fit=crop&q=80",
  eggBhurji: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&auto=format&fit=crop&q=80",
  muttonCurry: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Delicious_mutton_curry.jpg/960px-Delicious_mutton_curry.jpg",
  prawnMasala: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Chettinad_Prawn_Masala.JPG/960px-Chettinad_Prawn_Masala.JPG",
  squidMasala: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Squid_curry_%28Bondaas_Sukka%29.jpg/960px-Squid_curry_%28Bondaas_Sukka%29.jpg",
  dalTadka: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Dal_Tadka.jpg/960px-Dal_Tadka.jpg",
  dalMakhani: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Dal_makhani.jpg/960px-Dal_makhani.jpg",
  channaMasala: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Chana_masala.jpg/960px-Chana_masala.jpg",
  paneerButter: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Paneer_butter_masala.jpg/960px-Paneer_butter_masala.jpg",
  paneerTikka: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Paneer_tikka.jpg/960px-Paneer_tikka.jpg",
  gobiManchurian: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Gobi_Manchurian.jpg/960px-Gobi_Manchurian.jpg",
  jeeraRice: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Jeera_Rice_-_Indian_Cumin-Flavoured_Rice.jpg/960px-Jeera_Rice_-_Indian_Cumin-Flavoured_Rice.jpg",
  curdRice: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Curd_Rice_ThayirSaadam.JPG/960px-Curd_Rice_ThayirSaadam.JPG",
  chickenFriedRice: "https://upload.wikimedia.org/wikipedia/commons/2/22/Chicken_fried_rice.jpg",
  eggFriedRice: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Egg_fried_rice.jpg/960px-Egg_fried_rice.jpg",
  chickenNoodles: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Chicken_noodles.jpg/960px-Chicken_noodles.jpg",
  vegNoodles: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Veg_Hakka_Noodles.jpg/960px-Veg_Hakka_Noodles.jpg",
  chicken65: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Chicken_65.jpg/960px-Chicken_65.jpg",
  chickenLollipop: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Chicken_Lollipop.jpg/960px-Chicken_Lollipop.jpg",
  tandooriChicken: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Tandoori_chicken_laccha_piyaz1_%2836886283595%29.jpg/960px-Tandoori_chicken_laccha_piyaz1_%2836886283595%29.jpg"
};

const DISH_IMAGE_MAP = {
  "roti": IMG_CDN.roti,
  "butter roti": IMG_CDN.roti,
  "garlic roti": IMG_CDN.roti,
  "plain naan": IMG_CDN.plainNaan,
  "half naan": IMG_CDN.plainNaan,
  "butter naan": IMG_CDN.garlicNaan,
  "garlic naan": IMG_CDN.garlicNaan,
  "chicken masala": IMG_CDN.chickenMasala,
  "pepper chicken": IMG_CDN.pepperChicken,
  "ginger chicken": IMG_CDN.kadaiChicken,
  "garlic chicken": IMG_CDN.kadaiChicken,
  "chettinad chicken": IMG_CDN.chettinadChicken,
  "mughlai chicken": IMG_CDN.butterChicken,
  "punjabi chicken": IMG_CDN.chickenMasala,
  "chilli chicken": IMG_CDN.chilliChicken,
  "butter chicken": IMG_CDN.butterChicken,
  "andhra chicken": IMG_CDN.chettinadChicken,
  "egg podimas": IMG_CDN.eggBhurji,
  "egg keema": IMG_CDN.eggBhurji,
  "mutton masala": IMG_CDN.muttonCurry,
  "kadai masala": IMG_CDN.kadaiChicken,
  "prawn masala": IMG_CDN.prawnMasala,
  "squid masala": IMG_CDN.squidMasala,
  "naatu kozhi": IMG_CDN.chettinadChicken,
  "dal": IMG_CDN.dalTadka,
  "dal tadka": IMG_CDN.dalTadka,
  "dal makhani": IMG_CDN.dalMakhani,
  "channa masala": IMG_CDN.channaMasala,
  "paneer butter masala": IMG_CDN.paneerButter,
  "paneer masala": IMG_CDN.paneerButter,
  "mushroom masala": IMG_CDN.kadaiChicken,
  "gobi masala": IMG_CDN.gobiManchurian,
  "channa rice": IMG_CDN.jeeraRice,
  "jeera rice": IMG_CDN.jeeraRice,
  "paneer rice": IMG_CDN.jeeraRice,
  "mushroom rice": IMG_CDN.jeeraRice,
  "special thayir sadham": IMG_CDN.curdRice,
  "chicken rice": IMG_CDN.chickenFriedRice,
  "dhaba chicken rice": IMG_CDN.chickenFriedRice,
  "kadai rice": IMG_CDN.chickenFriedRice,
  "mutton rice": IMG_CDN.chickenFriedRice,
  "prawn rice": IMG_CDN.chickenFriedRice,
  "squid rice": IMG_CDN.chickenFriedRice,
  "naatu kozhi rice": IMG_CDN.chickenFriedRice,
  "egg rice": IMG_CDN.eggFriedRice,
  "chicken noodles": IMG_CDN.chickenNoodles,
  "egg noodles": IMG_CDN.chickenNoodles,
  "gobi noodles": IMG_CDN.vegNoodles,
  "veg noodles": IMG_CDN.vegNoodles,
  "chicken 65": IMG_CDN.chicken65,
  "chicken lollipop": IMG_CDN.chickenLollipop,
  "tandoori chicken": IMG_CDN.tandooriChicken,
  "quail 65": IMG_CDN.chicken65,
  "prawn 65": IMG_CDN.prawnMasala,
  "paneer 65": IMG_CDN.paneerTikka,
  "mushroom 65": IMG_CDN.gobiManchurian,
  "gobi 65": IMG_CDN.gobiManchurian
};

const getFallbackDishImage = (item) => {
  const name = (item?.name || "").toLowerCase();
  const cat = (item?.category || "").toLowerCase();
  if (name.includes("noodle") || cat.includes("noodle")) {
    return "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500&auto=format&fit=crop&q=80";
  }
  if (name.includes("rice") || name.includes("sadham") || cat.includes("rice")) {
    return "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&auto=format&fit=crop&q=80";
  }
  if (name.includes("roti") || name.includes("naan") || cat.includes("roti")) {
    return "https://images.unsplash.com/photo-1655979284091-eea0e93405ee?w=500&auto=format&fit=crop&q=80";
  }
  if (name.includes("tandoori")) {
    return "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?w=500&auto=format&fit=crop&q=80";
  }
  if (name.includes("65") || name.includes("lollipop") || cat.includes("65")) {
    return "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&auto=format&fit=crop&q=80";
  }
  if (name.includes("dal")) {
    return "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500&auto=format&fit=crop&q=80";
  }
  if (name.includes("mutton")) {
    return "https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=80";
  }
  if (item?.veg) {
    return "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&auto=format&fit=crop&q=80";
  }
  return "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&auto=format&fit=crop&q=80";
};

// Authentic dish image resolver (exact 57-item map + priority fallback)
const getDishImage = (item) => {
  if (item?.image) return item.image;
  const name = (item?.name || "").toLowerCase().trim();
  const cat = (item?.category || "").toLowerCase();

  if (DISH_IMAGE_MAP[name]) return DISH_IMAGE_MAP[name];

  if (name.includes("noodle") || cat.includes("noodle")) {
    return item?.veg ? IMG_CDN.vegNoodles : IMG_CDN.chickenNoodles;
  }
  if (name.includes("thayir") || name.includes("curd")) return IMG_CDN.curdRice;
  if (name.includes("egg") && name.includes("rice")) return IMG_CDN.eggFriedRice;
  if (name.includes("rice") || cat.includes("rice")) {
    return item?.veg ? IMG_CDN.jeeraRice : IMG_CDN.chickenFriedRice;
  }
  if (name.includes("lollipop")) return IMG_CDN.chickenLollipop;
  if (name.includes("tandoori")) return IMG_CDN.tandooriChicken;
  if (name.includes("65") || cat.includes("65")) {
    if (name.includes("prawn")) return IMG_CDN.prawnMasala;
    if (name.includes("paneer")) return IMG_CDN.paneerTikka;
    if (name.includes("gobi") || name.includes("mushroom")) return IMG_CDN.gobiManchurian;
    return IMG_CDN.chicken65;
  }
  if (name.includes("garlic naan") || name.includes("butter naan")) return IMG_CDN.garlicNaan;
  if (name.includes("naan")) return IMG_CDN.plainNaan;
  if (name.includes("roti") || name.includes("paratha") || cat.includes("roti")) return IMG_CDN.roti;
  if (name.includes("prawn")) return IMG_CDN.prawnMasala;
  if (name.includes("squid")) return IMG_CDN.squidMasala;
  if (name.includes("mutton")) return IMG_CDN.muttonCurry;
  if (name.includes("egg") || cat.includes("egg")) return IMG_CDN.eggBhurji;
  if (name.includes("dal makhani")) return IMG_CDN.dalMakhani;
  if (name.includes("dal")) return IMG_CDN.dalTadka;
  if (name.includes("channa") || name.includes("chana")) return IMG_CDN.channaMasala;
  if (name.includes("paneer")) return IMG_CDN.paneerButter;
  if (name.includes("gobi") || name.includes("mushroom")) return IMG_CDN.gobiManchurian;
  if (name.includes("butter chicken")) return IMG_CDN.butterChicken;
  if (name.includes("chilli chicken")) return IMG_CDN.chilliChicken;
  if (name.includes("pepper chicken")) return IMG_CDN.pepperChicken;
  if (name.includes("chettinad") || name.includes("andhra") || name.includes("kozhi")) return IMG_CDN.chettinadChicken;
  if (name.includes("chicken") || cat.includes("chicken")) return IMG_CDN.chickenMasala;

  return getFallbackDishImage(item);
};

// Add-ons list for Dish Detail / Combo Screen
const COMBO_ADDONS = [
  {
    id: "salad",
    name: "Fresh Salad Bowl",
    price: 25,
    priceStr: "₹25",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200&auto=format&fit=crop&q=80"
  },
  {
    id: "juice",
    name: "Fresh Orange Juice",
    price: 40,
    priceStr: "₹40",
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=200&auto=format&fit=crop&q=80"
  },
  {
    id: "naan",
    name: "Butter Garlic Naan",
    price: 30,
    priceStr: "₹30",
    image: "https://images.unsplash.com/photo-1655979284091-eea0e93405ee?w=200&auto=format&fit=crop&q=80"
  }
];

// Ingredients resolver for Food Detail
const getDishIngredients = (item) => {
  const name = (item?.name || "").toLowerCase();
  if (name.includes("burger")) {
    return [
      { icon: "🥬", name: "Crisp Lettuce" },
      { icon: "🍅", name: "Juicy Tomato" },
      { icon: "🧀", name: "Cheddar Cheese" },
      { icon: "🥩", name: "Grilled Patty" },
      { icon: "🧅", name: "Caramelized Onion" }
    ];
  }
  if (name.includes("salad") || name.includes("fruit")) {
    return [
      { icon: "🍎", name: "Fresh Apple" },
      { icon: "🥬", name: "Baby Greens" },
      { icon: "🍅", name: "Cherry Tomato" },
      { icon: "🥑", name: "Creamy Avocado" },
      { icon: "🌽", name: "Sweet Corn" }
    ];
  }
  if (name.includes("crab") || name.includes("fish") || name.includes("seafood")) {
    return [
      { icon: "🦀", name: "Fresh Crab" },
      { icon: "🌶️", name: "Spicy Pepper" },
      { icon: "🧄", name: "Garlic" },
      { icon: "🌿", name: "Curry Leaves" },
      { icon: "🍋", name: "Lemon" }
    ];
  }
  if (item?.veg) {
    return [
      { icon: "🧀", name: "Fresh Paneer" },
      { icon: "🍅", name: "Tomato Puree" },
      { icon: "🧈", name: "Desi Butter" },
      { icon: "🧅", name: "Crispy Onion" },
      { icon: "🌿", name: "Kasoori Methi" },
      { icon: "🧄", name: "Ginger Garlic" }
    ];
  }
  return [
    { icon: "🍗", name: "Farm Chicken" },
    { icon: "🍅", name: "Rich Tomato Gravy" },
    { icon: "🧈", name: "Makkhan Butter" },
    { icon: "🧅", name: "Golden Onion" },
    { icon: "🧄", name: "Garlic Cloves" },
    { icon: "🌿", name: "Fresh Coriander" }
  ];
};

// Calorie & Portion Subtitle
const getDishSubtitle = (item) => {
  const name = (item?.name || "").toLowerCase();
  if (name.includes("salad")) return "210 cal • 500 g";
  if (name.includes("burger")) return "380 cal • 320 g";
  if (name.includes("crab") || name.includes("fish")) return "290 cal • 400 g";
  if (name.includes("roti") || name.includes("naan")) return "160 cal • 2 pcs";
  if (name.includes("biryani") || name.includes("rice")) return "510 cal • 450 g";
  return "320 cal • 350 g";
};

// Demo delivery riders
const MOCK_RIDERS = [
  { name: "Demo Rider 1", phone: "9000000001", rating: 4.9, trips: 1420, vehicle: "Bike (XX-00-AB-1234)" },
  { name: "Demo Rider 2", phone: "9000000002", rating: 4.8, trips: 890, vehicle: "Scooter (XX-00-CD-5678)" },
  { name: "Demo Rider 3", phone: "9000000003", rating: 4.9, trips: 2100, vehicle: "Bike (XX-00-EF-9012)" },
  { name: "Demo Rider 4", phone: "9000000004", rating: 4.7, trips: 650, vehicle: "Scooter (XX-00-GH-3456)" }
];

export const OnlineDeliveryPortal = ({
  menu = [],
  orders = [],
  settings = {},
  offers = [],
  customers = [],
  onPlaceDeliveryOrder,
  onSwitchToDineIn,
  onLogout
}) => {
  // Navigation: 'Home' | 'Offer' | 'Menu' | 'Orders' | 'Account' | 'Cart'
  const [activeTab, setActiveTab] = useState("Home");
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);
  const [vegOnlyFilter, setVegOnlyFilter] = useState(false);
  const [nonVegOnlyFilter, setNonVegOnlyFilter] = useState(false);
  const [bestsellerOnly, setBestsellerOnly] = useState(false);

  // 🌟 PAGE 1 STATE: Welcome Splash Onboarding ("Delicious Foods")
  const [showWelcomeSplash, setShowWelcomeSplash] = useState(() => {
    return !localStorage.getItem("vrs_seen_welcome_splash");
  });

  // 🍗 PAGE 2 STATE: Dish Combo & Add-ons Checkout ("Fried Rice and Chicken")
  const [comboDish, setComboDish] = useState(null);
  const [comboQty, setComboQty] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState({
    salad: false,
    juice: false,
    naan: false
  });

  // Food Detail Modal
  const [selectedItemForDetail, setSelectedItemForDetail] = useState(null);
  const [detailQuantity, setDetailQuantity] = useState(1);

  // Favorites toggle
  const [favorites, setFavorites] = useState({});

  // Cart state
  const [cart, setCart] = useState({});
  const [offerFilter, setOfferFilter] = useState("ALL"); // 'ALL' | 'COMBO' | 'VEG' | 'NON_VEG'
  const [cookingInstructions, setCookingInstructions] = useState("");
  const [deliveryInstructions, setDeliveryInstructions] = useState([]);
  const [appliedOffer, setAppliedOffer] = useState(null);
  const [couponInput, setCouponInput] = useState("");
  const [copiedCoupon, setCopiedCoupon] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("UPI"); // 'UPI' | 'COD' | 'Card'

  // Delivery Address Form State
  const [customerName, setCustomerName] = useState("");
  const [customerMobile, setCustomerMobile] = useState("");
  const [houseNo, setHouseNo] = useState("");
  const [streetArea, setStreetArea] = useState("");
  const [landmark, setLandmark] = useState("");
  const [pincode, setPincode] = useState("636001");
  const [addressType, setAddressType] = useState("Home"); // 'Home' | 'Work' | 'Other'
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [mapCoords, setMapCoords] = useState({ lat: 11.6643, lng: 78.1460 });
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [locationStatus, setLocationStatus] = useState("");
  const [mapSearchQuery, setMapSearchQuery] = useState("");
  const [mapSuggestions, setMapSuggestions] = useState([]);

  // Active Live Tracking Order State
  const [activeTrackingOrderId, setActiveTrackingOrderId] = useState(() => {
    return localStorage.getItem("vrs_active_delivery_order_id") || null;
  });

  // Load saved delivery address if available
  useEffect(() => {
    const savedAddr = localStorage.getItem("vrs_delivery_address");
    if (savedAddr) {
      try {
        const parsed = JSON.parse(savedAddr);
        setCustomerName(parsed.name || "");
        setCustomerMobile(parsed.mobile || "");
        setHouseNo(parsed.houseNo || "");
        setStreetArea(parsed.streetArea || "");
        setLandmark(parsed.landmark || "");
        setPincode(parsed.pincode || "636001");
        setAddressType(parsed.addressType || "Home");
        if (parsed.lat && parsed.lng) {
          setMapCoords({ lat: Number(parsed.lat), lng: Number(parsed.lng) });
        }
      } catch (e) {}
    }
  }, []);

  const applyGeocodedPlace = (addrObj = {}, displayName = "", coords = null) => {
    if (coords) setMapCoords(coords);
    const doorPart = addrObj.house_number || addrObj.building || addrObj.amenity || "";
    const areaParts = [
      addrObj.road || addrObj.pedestrian || addrObj.residential,
      addrObj.neighbourhood || addrObj.suburb || addrObj.village || addrObj.town,
      addrObj.city || addrObj.state_district || addrObj.county
    ].filter(Boolean);
    const areaText = areaParts.length > 0
      ? [...new Set(areaParts)].join(", ")
      : displayName.split(",").slice(0, 3).join(",").trim();

    if (doorPart && !houseNo.trim()) {
      setHouseNo(doorPart);
    }
    if (areaText) {
      setStreetArea(areaText);
    }
    if (addrObj.suburb || addrObj.neighbourhood) {
      setLandmark(addrObj.suburb || addrObj.neighbourhood);
    }
    if (addrObj.postcode) {
      setPincode(String(addrObj.postcode).replace(/\D/g, "").slice(0, 6) || pincode);
    }
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus("GPS is not supported in this browser. Search your area below.");
      return;
    }
    setIsFetchingLocation(true);
    setLocationStatus("Fetching your GPS location...");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lng = Number(pos.coords.longitude.toFixed(6));
        setMapCoords({ lat, lng });
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&addressdetails=1`
          );
          if (!res.ok) throw new Error("Reverse geocode failed");
          const data = await res.json();
          applyGeocodedPlace(data.address || {}, data.display_name || "", { lat, lng });
          setLocationStatus("Address auto-filled from GPS location");
        } catch (err) {
          setLocationStatus(`Pinned (${lat}, ${lng}) — please check street details`);
        } finally {
          setIsFetchingLocation(false);
        }
      },
      (err) => {
        setIsFetchingLocation(false);
        setLocationStatus(
          err.code === 1
            ? "Location permission denied. Search your street or area below."
            : "Unable to get GPS signal. Search your street or area below."
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
    );
  };

  const handleSearchMapPlace = async (e) => {
    e?.preventDefault();
    const q = mapSearchQuery.trim();
    if (!q) return;
    setIsFetchingLocation(true);
    setLocationStatus("Searching map locations...");
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(q)}&addressdetails=1&limit=4&countrycodes=in`
      );
      if (!res.ok) throw new Error("Search failed");
      const results = await res.json();
      setMapSuggestions(Array.isArray(results) ? results : []);
      if (!results || results.length === 0) {
        setLocationStatus("No exact map match found. Try street or city name.");
      } else {
        setLocationStatus("Tap a matching location below to fill address");
      }
    } catch (err) {
      setLocationStatus("Map search unavailable right now.");
    } finally {
      setIsFetchingLocation(false);
    }
  };

  const persistDeliveryAddress = (overrides = {}) => {
    const cleanName = (overrides.name ?? customerName).trim();
    const cleanMob = (overrides.mobile ?? customerMobile).trim();
    const cleanHouse = (overrides.houseNo ?? houseNo).trim();
    const cleanStreet = (overrides.streetArea ?? streetArea).trim();
    const cleanLandmark = (overrides.landmark ?? landmark).trim();
    const cleanPin = (overrides.pincode ?? pincode).trim() || "636001";
    const cleanType = overrides.addressType ?? addressType;

    setCustomerName(cleanName);
    setCustomerMobile(cleanMob);
    setHouseNo(cleanHouse);
    setStreetArea(cleanStreet);
    setLandmark(cleanLandmark);
    setPincode(cleanPin);

    localStorage.setItem("vrs_delivery_address", JSON.stringify({
      name: cleanName,
      mobile: cleanMob,
      houseNo: cleanHouse,
      streetArea: cleanStreet,
      landmark: cleanLandmark,
      pincode: cleanPin,
      addressType: cleanType,
      lat: mapCoords.lat,
      lng: mapCoords.lng
    }));
  };

  // Look up customer name automatically if mobile matches CRM
  useEffect(() => {
    if (customerMobile && customerMobile.length === 10) {
      const match = customers.find(c => c.mobile === customerMobile);
      if (match && match.name && !customerName) {
        setCustomerName(match.name);
      }
    }
  }, [customerMobile, customers, customerName]);

  // Categories list
  const categories = useMemo(() => {
    const uniqueCats = [...new Set(menu.map(i => i.category).filter(Boolean))];
    return ["All", ...uniqueCats];
  }, [menu]);

  // Filtered Menu Items
  const filteredItems = useMemo(() => {
    return menu.filter(item => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name?.toLowerCase().includes(q) || String(item.no || '').includes(q);
        const matchesCat = item.category?.toLowerCase().includes(q);
        if (!matchesName && !matchesCat) return false;
      }
      if (activeCategory !== "All" && item.category !== activeCategory) {
        return false;
      }
      if (vegOnlyFilter && !item.veg) return false;
      if (nonVegOnlyFilter && item.veg) return false;
      if (bestsellerOnly && !item.is_special && item.price < 150) return false;
      return true;
    });
  }, [menu, searchQuery, activeCategory, vegOnlyFilter, nonVegOnlyFilter, bestsellerOnly]);

  // Daily Deals for Home Screen (cards matching Screen 1)
  const dailyDeals = useMemo(() => {
    if (menu.length === 0) return [];
    return menu.slice(0, 6);
  }, [menu]);

  // Top of the Week item (horizontal card matching Screen 1)
  const topOfTheWeek = useMemo(() => {
    if (menu.length === 0) return null;
    return menu.find(i => i.is_special) || menu[1] || menu[0];
  }, [menu]);

  // Dedicated "Fried Rice and Chicken" dish for combo screen
  const friedRiceDish = useMemo(() => {
    return menu.find(i => (i.name || '').toLowerCase().includes('rice') || (i.name || '').toLowerCase().includes('chicken')) || {
      id: "COMBO-FRC",
      name: "Fried Rice and Chicken",
      price: 350,
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&auto=format&fit=crop&q=80",
      category: "Special Combos"
    };
  }, [menu]);

  // Direct-order Dish & Combo Offers (replaces coupon voucher cards on Offers tab)
  const orderableOffers = useMemo(() => {
    const findPrice = (keyword, fallback) => {
      const hit = menu.find(m => (m.name || "").toLowerCase().includes(keyword.toLowerCase()));
      return hit ? Number(hit.price) : fallback;
    };

    const butterChickenOrig = findPrice("butter chicken", 210) + findPrice("butter naan", 50) * 2;
    const paneerComboOrig = findPrice("paneer butter masala", 170) + findPrice("butter roti", 20) * 2;
    const chickenRiceComboOrig = findPrice("chicken 65", 160) + findPrice("chicken rice", 120);
    const dalNaanOrig = findPrice("dal makhani", 150) + findPrice("garlic naan", 80);
    const muttonOrig = findPrice("mutton masala", 250);
    const gobiNoodlesOrig = findPrice("gobi 65", 150) + findPrice("veg noodles", 100);

    const curated = [
      {
        id: "DEAL-COMBO-1",
        name: "Butter Chicken & 2 Butter Naan",
        subtitle: "1x Butter Chicken • 2x Butter Naan",
        category: "Combo",
        veg: false,
        originalPrice: butterChickenOrig,
        price: Math.max(199, butterChickenOrig - 60),
        image: getDishImage({ name: "Butter Chicken", category: "Chicken Gravy", veg: false })
      },
      {
        id: "DEAL-COMBO-2",
        name: "Paneer Butter Masala & 2 Butter Roti",
        subtitle: "1x Paneer Butter Masala • 2x Butter Roti",
        category: "Combo",
        veg: true,
        originalPrice: paneerComboOrig,
        price: Math.max(149, paneerComboOrig - 40),
        image: getDishImage({ name: "Paneer Butter Masala", category: "Veg Varieties", veg: true })
      },
      {
        id: "DEAL-COMBO-3",
        name: "Chicken 65 & Chicken Rice Combo",
        subtitle: "1x Chicken 65 • 1x Chicken Rice",
        category: "Combo",
        veg: false,
        originalPrice: chickenRiceComboOrig,
        price: Math.max(199, chickenRiceComboOrig - 50),
        image: getDishImage({ name: "Chicken 65", category: "Chicken 65 Varieties", veg: false })
      },
      {
        id: "DEAL-DUO-1",
        name: "Dal Makhani & Garlic Naan Deal",
        subtitle: "1x Dal Makhani • 1x Garlic Naan",
        category: "Single & Duo",
        veg: true,
        originalPrice: dalNaanOrig,
        price: Math.max(149, dalNaanOrig - 45),
        image: getDishImage({ name: "Dal Makhani", category: "Veg Varieties", veg: true })
      },
      {
        id: "DEAL-DISH-1",
        name: "Mutton Masala Special",
        subtitle: "Flat ₹35 OFF on Mutton Masala",
        category: "Single & Duo",
        veg: false,
        originalPrice: muttonOrig,
        price: Math.max(179, muttonOrig - 35),
        image: getDishImage({ name: "Mutton Masala", category: "Gravy", veg: false })
      },
      {
        id: "DEAL-COMBO-4",
        name: "Gobi 65 & Veg Noodles Combo",
        subtitle: "1x Gobi 65 • 1x Veg Noodles",
        category: "Combo",
        veg: true,
        originalPrice: gobiNoodlesOrig,
        price: Math.max(169, gobiNoodlesOrig - 50),
        image: getDishImage({ name: "Veg Noodles", category: "Noodles", veg: true })
      }
    ];

    // Also include any active Admin offers configured with an explicit offerPrice
    const adminDeals = (offers || [])
      .filter(o => o.isActive !== false && Number(o.offerPrice) > 0)
      .map(o => ({
        id: `DEAL-${o.id}`,
        name: o.title,
        subtitle: o.notes || "Special Restaurant Offer",
        category: o.discountType === "combo" ? "Combo" : "Single & Duo",
        veg: o.veg !== undefined ? o.veg : true,
        originalPrice: Number(o.originalPrice) || Math.round(Number(o.offerPrice) * 1.2),
        price: Number(o.offerPrice),
        image: getDishImage({ name: o.title, veg: o.veg !== false })
      }));

    return [...adminDeals, ...curated];
  }, [menu, offers]);

  const filteredOrderableOffers = useMemo(() => {
    return orderableOffers.filter(d => {
      if (offerFilter === "COMBO") return d.category === "Combo";
      if (offerFilter === "VEG") return d.veg === true;
      if (offerFilter === "NON_VEG") return d.veg === false;
      return true;
    });
  }, [orderableOffers, offerFilter]);

  const resolveCartEntry = (id) => {
    const item = menu.find(i => String(i.id) === String(id));
    if (item) {
      return {
        ...item,
        displayName: item.name,
        displayPrice: item.price,
        displayImage: getDishImage(item),
        displaySub: item.category || "Chef Special"
      };
    }
    const deal = orderableOffers.find(d => String(d.id) === String(id));
    if (deal) {
      return {
        ...deal,
        displayName: deal.name,
        displayPrice: deal.price,
        displayImage: deal.image,
        displaySub: deal.subtitle
      };
    }
    const addon = COMBO_ADDONS.find(a => a.id === id);
    if (addon) {
      return {
        ...addon,
        displayName: addon.name,
        displayPrice: addon.price,
        displayImage: addon.image,
        displaySub: "Add-on"
      };
    }
    return null;
  };

  // Cart calculations
  const cartItemCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const cartSubtotal = useMemo(() => {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const entry = resolveCartEntry(id);
      return entry ? sum + (entry.displayPrice * qty) : sum;
    }, 0);
  }, [cart, menu, orderableOffers]);

  const baseDeliveryFee = 40;
  const freeDeliveryThreshold = 299;
  const deliveryFee = cartSubtotal >= freeDeliveryThreshold ? 0 : baseDeliveryFee;
  const packagingFee = cartItemCount > 0 ? 15 : 0;
  const gstPercentage = 5;
  const gstAmount = Math.round((cartSubtotal * gstPercentage) / 100);

  // Discount calculation
  const discountAmount = useMemo(() => {
    if (!appliedOffer) return 0;
    if (appliedOffer.discountType === "percentage") {
      return Math.round((cartSubtotal * (appliedOffer.discountValue || 10)) / 100);
    }
    return Math.min(appliedOffer.discountValue || 0, cartSubtotal);
  }, [appliedOffer, cartSubtotal]);

  const cartNetTotal = Math.max(0, cartSubtotal + deliveryFee + packagingFee + gstAmount - discountAmount);

  // Cart handlers
  const handleAddToCart = (itemId, qtyToAdd = 1) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + qtyToAdd
    }));
  };

  const handleRemoveFromCart = (itemId) => {
    setCart(prev => {
      const current = prev[itemId] || 0;
      if (current <= 1) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: current - 1 };
    });
  };

  const handleDeleteItem = (itemId) => {
    setCart(prev => {
      const copy = { ...prev };
      delete copy[itemId];
      return copy;
    });
  };

  const toggleFavorite = (itemId, e) => {
    e?.stopPropagation();
    setFavorites(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  // Open Food Detail Modal
  const openItemDetail = (item) => {
    setSelectedItemForDetail(item);
    setDetailQuantity(cart[item.id] || 1);
  };

  // Open Dish Combo Checkout Screen
  const openComboScreen = (dish) => {
    setComboDish(dish || friedRiceDish);
    setComboQty(1);
    setSelectedAddons({ salad: false, juice: false, naan: false });
  };

  // Checkout from Combo Screen
  const handleComboCheckout = () => {
    if (!comboDish) return;
    // Add main dish to cart
    handleAddToCart(comboDish.id, comboQty);
    // Add selected add-ons to cart
    Object.entries(selectedAddons).forEach(([addonId, isSelected]) => {
      if (isSelected) {
        handleAddToCart(addonId, 1);
      }
    });
    setComboDish(null);
    setActiveTab("Cart");
  };

  // Available Offers list
  const availableOffersList = useMemo(() => {
    const list = [...offers];
    if (!list.some(o => o.code === "WELCOME50")) {
      list.push({
        id: "OFF-W50",
        code: "WELCOME50",
        title: "First Order Discount",
        discountType: "flat",
        discountValue: 50,
        minBillAmount: 200,
        notes: "Flat ₹50 OFF on food bill above ₹200",
        isActive: true
      });
    }
    if (!list.some(o => o.code === "FREEDEL")) {
      list.push({
        id: "OFF-FD",
        code: "FREEDEL",
        title: "Free Delivery Special",
        discountType: "flat",
        discountValue: baseDeliveryFee,
        minBillAmount: 150,
        notes: `Free door delivery on orders above ₹150 (Saves ₹${baseDeliveryFee})`,
        isActive: true
      });
    }
    if (!list.some(o => o.code === "DHABA10")) {
      list.push({
        id: "OFF-D10",
        code: "DHABA10",
        title: "10% Super Saver",
        discountType: "percentage",
        discountValue: 10,
        minBillAmount: 400,
        notes: "10% OFF on all meals above ₹400",
        isActive: true
      });
    }
    return list;
  }, [offers, baseDeliveryFee]);

  const handleApplyCoupon = (codeToApply) => {
    const code = (codeToApply || couponInput).trim().toUpperCase();
    if (!code) return;
    
    const offer = availableOffersList.find(o => o.code.toUpperCase() === code);
    if (!offer) {
      alert("Invalid or expired coupon code!");
      return;
    }

    if (cartSubtotal > 0 && cartSubtotal < (offer.minBillAmount || 0)) {
      alert(`This coupon requires a minimum food bill of ₹${offer.minBillAmount}`);
      return;
    }

    setAppliedOffer(offer);
    setCouponInput("");
    alert(`🎉 Coupon "${offer.code}" applied successfully!`);
  };

  const copyCouponCode = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCoupon(code);
    setTimeout(() => setCopiedCoupon(null), 2500);
  };

  // Place delivery order (Cart checkout action)
  const handlePlaceOrder = () => {
    if (!customerMobile || customerMobile.trim().length !== 10) {
      alert("Please enter a valid 10-digit mobile number for delivery updates!");
      setShowAddressModal(true);
      return;
    }

    if (!houseNo || !streetArea) {
      alert("Please enter your complete delivery address!");
      setShowAddressModal(true);
      return;
    }

    const itemsArray = Object.entries(cart).map(([id, qty]) => {
      const entry = resolveCartEntry(id);
      if (!entry) return null;
      return {
        id: entry.id || id,
        name: entry.displayName,
        price: entry.displayPrice,
        category: entry.displaySub,
        veg: entry.veg,
        quantity: qty
      };
    }).filter(Boolean);

    if (itemsArray.length === 0) {
      alert("Your cart is empty. Please add items to proceed!");
      return;
    }

    const assignedRider = MOCK_RIDERS[Math.floor(Math.random() * MOCK_RIDERS.length)];
    const newOrderId = "ORD-DEL-" + Math.floor(1000 + Math.random() * 9000);
    const newDeliveryOrder = {
      id: newOrderId,
      tableNumber: "Delivery",
      tokenNumber: "DEL-" + Math.floor(100 + Math.random() * 900),
      orderType: "Delivery",
      items: itemsArray,
      subtotal: cartSubtotal,
      total: cartSubtotal,
      packagingCharge: packagingFee,
      deliveryFee,
      discountAmount,
      discountCode: appliedOffer ? appliedOffer.code : "",
      netTotal: cartNetTotal,
      customerName: customerName.trim() || "Customer",
      customerMobile: customerMobile.trim(),
      deliveryAddress: {
        houseNo: houseNo.trim(),
        streetArea: streetArea.trim(),
        landmark: landmark.trim(),
        pincode: pincode.trim(),
        addressType,
        lat: mapCoords.lat,
        lng: mapCoords.lng
      },
      deliveryInstructions: deliveryInstructions.join(", ") + (cookingInstructions ? ` | Note: ${cookingInstructions}` : ""),
      deliveryPartner: assignedRider,
      deliveryStatus: "Confirmed",
      paymentMethod,
      paymentStatus: paymentMethod === 'COD' ? 'Pending (COD)' : 'Paid Online',
      status: "Confirmed",
      estimatedDeliveryTime: "30-35 mins",
      timestamp: new Date().toISOString()
    };

    persistDeliveryAddress();

    if (onPlaceDeliveryOrder) {
      onPlaceDeliveryOrder(newDeliveryOrder);
    }

    setActiveTrackingOrderId(newOrderId);
    localStorage.setItem("vrs_active_delivery_order_id", newOrderId);

    setCart({});
    setActiveTab("Orders");
  };

  // Find active tracking order details
  const activeTrackingOrder = useMemo(() => {
    if (!activeTrackingOrderId) return null;
    return orders.find(o => o.id === activeTrackingOrderId) || null;
  }, [orders, activeTrackingOrderId]);

  // Delivery order history
  const pastDeliveryOrders = useMemo(() => {
    return orders.filter(o => o.orderType === "Delivery" || o.tableNumber === "Delivery");
  }, [orders]);

  return (
    <div className="pink-theme-app-container">
      {/* Desktop Top Navigation Bar (>=1024px replaces mobile bottom bar) */}
      <nav className="desktop-delivery-nav" aria-label="Desktop Delivery Navigation">
        <div className="ddn-brand">
          <Bike size={18} color="#FF2E63" />
          <strong>{settings.name || "ABC Restaurant"}</strong>
        </div>
        <div className="ddn-tabs">
          <button type="button" className={activeTab === "Home" ? "active" : ""} onClick={() => setActiveTab("Home")}>
            <HomeIcon size={15} /> Home
          </button>
          <button type="button" className={activeTab === "Offers" ? "active" : ""} onClick={() => setActiveTab("Offers")}>
            <Tag size={15} /> Offers
          </button>
          <button type="button" className={activeTab === "Menu" ? "active" : ""} onClick={() => setActiveTab("Menu")}>
            <UtensilsCrossed size={15} /> Menu
          </button>
          <button type="button" className={activeTab === "Orders" ? "active" : ""} onClick={() => setActiveTab("Orders")}>
            <ShoppingBag size={15} /> Orders
          </button>
          <button type="button" className={activeTab === "Account" ? "active" : ""} onClick={() => setActiveTab("Account")}>
            <User size={15} /> Account
          </button>
          {cartItemCount > 0 && (
            <button type="button" className={activeTab === "Cart" ? "active ddn-cart-btn" : "ddn-cart-btn"} onClick={() => setActiveTab("Cart")}>
              <ShoppingCart size={15} /> Cart ({cartItemCount})
            </button>
          )}
        </div>
      </nav>

      {/* ========================================================= */}
      {/* 🌟 PAGE 1: WELCOME / ONBOARDING SPLASH SCREEN */}
      {/* (Exact match to media_1794039423197_1e6e0fc1.png) */}
      {/* ========================================================= */}
      <AnimatePresence>
        {showWelcomeSplash && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="welcome-splash-overlay"
          >
            {/* Top 55% Crisp Chicken Wings Image */}
            <div className="wso-image-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=900&auto=format&fit=crop&q=80" 
                alt="Delicious glazed crispy chicken"
                className="wso-chicken-wings-hero-img"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = heroBg;
                }}
              />
              <div className="wso-bottom-gradient-fade" />
            </div>

            {/* Bottom Content Area */}
            <div className="wso-content-area">
              <h1 className="wso-title-delicious">
                Delicious<br />
                Foods
              </h1>

              <p className="wso-description-text">
                Let us help you discover the best food of the week
              </p>

              <div className="wso-buttons-flex-row">
                {/* Purple "Get Started" Button */}
                <button 
                  className="wso-purple-start-btn"
                  onClick={() => {
                    setShowWelcomeSplash(false);
                    localStorage.setItem("vrs_seen_welcome_splash", "true");
                  }}
                >
                  Get Started
                </button>

                {/* Circular Coral Play Button */}
                <button 
                  className="wso-coral-play-circle-btn"
                  onClick={() => {
                    setShowWelcomeSplash(false);
                    localStorage.setItem("vrs_seen_welcome_splash", "true");
                  }}
                  aria-label="Play or Explore"
                >
                  <Play size={18} fill="#FFFFFF" color="#FFFFFF" style={{ marginLeft: 3 }} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================= */}
      {/* 🍗 PAGE 2: DISH DETAIL & ADD-ONS SHEET */}
      {/* ========================================================= */}
      <AnimatePresence>
        {comboDish && (() => {
          const comboUnitPrice = Number(
            menu.find(m => String(m.id) === String(comboDish.id))?.price ?? comboDish.price ?? 0
          );
          const addonsTotal = COMBO_ADDONS.reduce(
            (sum, addon) => sum + (selectedAddons[addon.id] ? addon.price : 0),
            0
          );
          const comboGrandTotal = (comboUnitPrice * comboQty) + addonsTotal;

          return (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 240 }}
              className="combo-screen-fullscreen-modal"
            >
              {/* Top Dish Image with Translucent Back Button */}
              <div className="cs-top-dish-photo-box">
                <img 
                  src={getDishImage(comboDish)}
                  alt={comboDish.name}
                  className="cs-dish-cover-img"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = getFallbackDishImage(comboDish);
                  }}
                />
                <button 
                  className="cs-back-translucent-btn"
                  onClick={() => setComboDish(null)}
                  aria-label="Go Back"
                >
                  <ArrowLeft size={20} color="#FFFFFF" />
                </button>
              </div>

              {/* Bottom Content Sheet */}
              <div className="cs-details-sheet">
                {/* Dish Title, Subtitle, Stepper & Price Box */}
                <div className="cs-header-info-row">
                  <div className="cs-header-left">
                    <h2 className="cs-dish-headline">{comboDish.name}</h2>
                    <span className="cs-restaurant-sublabel">{settings.name || "ABC Restaurant"}</span>

                    {/* [- 1 +] Stepper Pill */}
                    <div className="cs-stepper-pill-box">
                      <button 
                        type="button"
                        className="cs-stp-btn minus"
                        onClick={() => setComboQty(q => Math.max(1, q - 1))}
                      >
                        <Minus size={14} color="#0F172A" />
                      </button>
                      <span className="cs-stp-val">{comboQty}</span>
                      <button 
                        type="button"
                        className="cs-stp-btn plus"
                        onClick={() => setComboQty(q => q + 1)}
                      >
                        <Plus size={14} color="#0F172A" />
                      </button>
                    </div>
                  </div>

                  {/* Unit Price Box on Right in ₹ */}
                  <div className="cs-price-outline-box">
                    <span className="cs-price-green-text">₹{comboUnitPrice}</span>
                  </div>
                </div>

                {/* Optional Add-ons */}
                <div className="cs-addons-heading">Add-ons (Optional)</div>
                <div className="cs-addons-list">
                  {COMBO_ADDONS.map(addon => {
                    const isChecked = !!selectedAddons[addon.id];
                    return (
                      <div 
                        key={addon.id} 
                        className={`cs-addon-item-card ${isChecked ? 'active' : ''}`}
                        onClick={() => setSelectedAddons(prev => ({
                          ...prev,
                          [addon.id]: !prev[addon.id]
                        }))}
                      >
                        <div className="cs-addon-left-col">
                          <div className="cs-addon-thumb-ring">
                            <img src={addon.image} alt={addon.name} className="cs-addon-thumb-img" />
                          </div>
                          <span className="cs-addon-title">{addon.name}</span>
                        </div>

                        <div className="cs-addon-right-col">
                          <span className="cs-addon-price-mint">{addon.priceStr}</span>
                          <div className={`cs-checkbox-bubble ${isChecked ? 'checked' : ''}`}>
                            {isChecked && <Check size={12} color="#FFFFFF" strokeWidth={3} />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Dashed Line Separator */}
                <div className="cs-dashed-line-divider" />

                {/* Total Price Row */}
                <div className="cs-total-summary-row">
                  <span className="cs-total-text">Total Price</span>
                  <span className="cs-total-green-amount">₹{comboGrandTotal}</span>
                </div>

                {/* Primary Check Out Pill Button */}
                <button 
                  type="button"
                  className="cs-checkout-coral-pill-btn"
                  onClick={handleComboCheckout}
                >
                  Add &amp; Check Out • ₹{comboGrandTotal}
                </button>
              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* ========================================================= */}
      {/* 🔝 SCREEN 1 SEARCH BAR & FILTERS (Only for Home & Menu) */}
      {/* ========================================================= */}
      {(activeTab === "Home" || activeTab === "Menu") && (
        <header className="pink-top-header">
          {/* Search bar + Pink Filter button */}
          <div className="pth-search-row">
            <div className="pth-search-input-wrapper">
              <Search size={18} className="search-gray-icon" />
              <input 
                type="text" 
                placeholder="Search dishes..."
                value={searchQuery}
                onChange={e => {
                  setSearchQuery(e.target.value);
                  if (activeTab === "Home" && e.target.value.trim()) {
                    setActiveTab("Menu");
                  }
                }}
              />
              {searchQuery && (
                <button className="btn-clear-q" onClick={() => setSearchQuery("")}>
                  <X size={15} />
                </button>
              )}
            </div>

            <button 
              className="pth-pink-filter-btn"
              onClick={() => setShowFilterDrawer(prev => !prev)}
            >
              <SlidersHorizontal size={18} color="#FFFFFF" />
            </button>
          </div>

          {/* Single-row Filter Pills */}
          <AnimatePresence>
            {showFilterDrawer && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="filter-chips-expandable"
              >
                <button 
                  type="button"
                  className={`quick-pill ${vegOnlyFilter ? 'active' : ''}`}
                  onClick={() => {
                    setVegOnlyFilter(v => !v);
                    setNonVegOnlyFilter(false);
                  }}
                >
                  <span className="qp-dot veg" /> Veg
                </button>
                <button 
                  type="button"
                  className={`quick-pill ${nonVegOnlyFilter ? 'active' : ''}`}
                  onClick={() => {
                    setNonVegOnlyFilter(v => !v);
                    setVegOnlyFilter(false);
                  }}
                >
                  <span className="qp-dot non-veg" /> Non-Veg
                </button>
                <button 
                  type="button"
                  className={`quick-pill ${bestsellerOnly ? 'active' : ''}`}
                  onClick={() => setBestsellerOnly(v => !v)}
                >
                  Specials
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      )}

      {/* Main Body per Tab */}
      <main className="pink-main-scroll-body">
        {/* ========================================================= */}
        {/* TAB 1: HOME (Screen 1 in Uploaded Mockup) */}
        {/* ========================================================= */}
        {activeTab === "Home" && (
          <div className="screen-home-view">
            {/* Active Delivery Notification Pill (if any) */}
            {activeTrackingOrderId && (
              <div className="active-order-floating-pill" onClick={() => setActiveTab("Orders")}>
                <div className="aofp-left">
                  <Bike size={18} className="anim-bike" />
                  <div>
                    <strong>Order in Delivery Transit</strong>
                    <small>Tap to track live rider location</small>
                  </div>
                </div>
                <ChevronRight size={18} />
              </div>
            )}

            {/* 🔥 HERO SPECIAL DEAL BANNER */}
            <div className="special-deal-banner-card">
              <div className="sdb-dish-left">
                <img 
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=450&auto=format&fit=crop&q=80" 
                  alt="Special Deal Burger Feast"
                  className="sdb-popping-dish-img"
                />
              </div>

              <div className="sdb-content-right">
                <span className="sdb-tag">Special Deal For</span>
                <h2 className="sdb-month-title">January Feast</h2>
                <button 
                  className="sdb-buy-now-btn"
                  onClick={() => {
                    if (dailyDeals[0]) {
                      handleAddToCart(dailyDeals[0].id);
                      setActiveTab("Cart");
                    }
                  }}
                >
                  Buy Now
                </button>
              </div>
            </div>

            {/* 🍗 FEATURED CHEF COMBO BANNER (Opens Screen 2: Fried Rice and Chicken) */}
            <div 
              className="featured-combo-promo-strip"
              onClick={() => openComboScreen(friedRiceDish)}
            >
              <div className="fcps-left">
                <span className="fcps-tag">★ Chef's Special Combo</span>
                <h3>{friedRiceDish.name}</h3>
                <p>Tap to customize with add-ons • ₹{friedRiceDish.price}</p>
              </div>
              <button className="fcps-open-btn">
                <span>Customize</span>
                <ChevronRight size={16} />
              </button>
            </div>

            {/* 🍔 SECTION: YOUR DAILY DEALS (Horizontal Cards from Screen 1) */}
            <div className="home-section-container">
              <div className="hsc-header-row">
                <h3 className="hsc-title">Your Daily Deals</h3>
                <button className="hsc-see-all-link" onClick={() => setActiveTab("Menu")}>
                  See All
                </button>
              </div>

              <div className="daily-deals-scroll-row">
                {dailyDeals.map(item => {
                  return (
                    <div 
                      key={item.id} 
                      className="daily-deal-card"
                      onClick={() => openComboScreen(item)}
                    >
                      <div className="ddc-img-holder">
                        <img 
                          src={getDishImage(item)} 
                          alt={item.name} 
                          className="ddc-dish-img"
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = getFallbackDishImage(item);
                          }}
                        />
                      </div>

                      <div className="ddc-info">
                        <h4 className="ddc-name">{item.name}</h4>
                        <span className="ddc-sub">{item.category || "Daily Deal"}</span>

                        <div className="ddc-bottom-row">
                          <span className="ddc-price">₹ {item.price}</span>
                          
                          <button 
                            className="ddc-pink-plus-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddToCart(item.id);
                            }}
                            aria-label="Add to cart"
                          >
                            <Plus size={16} color="#FFFFFF" strokeWidth={2.5} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 🥗 SECTION: TOP OF THE WEEK (Horizontal Card from Screen 1) */}
            {topOfTheWeek && (
              <div className="home-section-container">
                <div className="hsc-header-row">
                  <h3 className="hsc-title">Top of The Week</h3>
                  <button className="hsc-see-all-link" onClick={() => setActiveTab("Menu")}>
                    See All
                  </button>
                </div>

                <div 
                  className="top-week-card"
                  onClick={() => openComboScreen(topOfTheWeek)}
                >
                  <div className="twc-left-dish">
                    <img 
                      src={getDishImage(topOfTheWeek)} 
                      alt={topOfTheWeek.name} 
                      className="twc-round-bowl-img"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = getFallbackDishImage(topOfTheWeek);
                      }}
                    />
                  </div>

                  <div className="twc-center-info">
                    <h4 className="twc-title">{topOfTheWeek.name}</h4>
                    <span className="twc-price">₹ {topOfTheWeek.price}</span>
                    <div className="twc-free-delivery-tag">
                      <Bike size={13} color="#EA580C" />
                      <span>Free delivery</span>
                    </div>
                  </div>

                  <div className="twc-right-actions">
                    <button 
                      className="twc-heart-btn"
                      onClick={(e) => toggleFavorite(topOfTheWeek.id, e)}
                    >
                      <Heart 
                        size={18} 
                        color={favorites[topOfTheWeek.id] ? "#FF2E63" : "#CBD5E1"} 
                        fill={favorites[topOfTheWeek.id] ? "#FF2E63" : "none"}
                      />
                    </button>

                    <button 
                      className="twc-pink-plus-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(topOfTheWeek.id);
                      }}
                      aria-label="Add to cart"
                    >
                      <Plus size={16} color="#FFFFFF" strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: OFFERS (Direct-Order Food & Combo Offers) */}
        {/* ========================================================= */}
        {activeTab === "Offer" && (
          <div className="screen-offers-view">
            <div className="subpage-header-bar">
              <button className="subpage-back-btn" onClick={() => setActiveTab("Home")}>
                <ArrowLeft size={18} color="#FF2E63" />
              </button>
              <h2 className="subpage-header-title">Special Offers</h2>
              <div style={{ width: 42 }} />
            </div>

            <div className="offer-filter-pills">
              {[
                { key: "ALL", label: `All (${orderableOffers.length})` },
                { key: "COMBO", label: "Combos" },
                { key: "VEG", label: "Veg" },
                { key: "NON_VEG", label: "Non-Veg" }
              ].map(tab => (
                <button
                  key={tab.key}
                  type="button"
                  className={`menu-cat-chip ${offerFilter === tab.key ? 'active' : ''}`}
                  onClick={() => setOfferFilter(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="deal-orders-list">
              {filteredOrderableOffers.map(deal => {
                const qty = cart[deal.id] || 0;
                const savings = Math.max(0, (deal.originalPrice || 0) - deal.price);
                return (
                  <div key={deal.id} className="deal-order-card">
                    <div className="doc-thumb-wrap">
                      <img src={deal.image} alt={deal.name} className="doc-thumb-img" />
                      <span className={`veg-dot-badge ${deal.veg ? 'veg' : 'non-veg'}`} />
                    </div>

                    <div className="doc-body">
                      <div className="doc-top-badges">
                        {savings > 0 ? (
                          <span className="doc-save-tag">Save ₹{savings}</span>
                        ) : (
                          <span className="doc-cat-tag">{deal.category}</span>
                        )}
                      </div>

                      <h3 className="doc-title">{deal.name}</h3>
                      <p className="doc-subtitle">{deal.subtitle}</p>

                      <div className="doc-bottom-row">
                        <div className="doc-price-group">
                          <strong className="doc-offer-price">₹{deal.price}</strong>
                          {deal.originalPrice > deal.price && (
                            <span className="doc-orig-price">₹{deal.originalPrice}</span>
                          )}
                        </div>

                        <div className="doc-actions">
                          {qty > 0 ? (
                            <div className="doc-stepper">
                              <button type="button" onClick={() => handleRemoveFromCart(deal.id)}><Minus size={13} /></button>
                              <span>{qty}</span>
                              <button type="button" onClick={() => handleAddToCart(deal.id)}><Plus size={13} /></button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              className="doc-add-btn"
                              onClick={() => handleAddToCart(deal.id)}
                            >
                              + Add
                            </button>
                          )}

                          <button
                            type="button"
                            className="doc-order-btn"
                            onClick={() => {
                              if (qty === 0) handleAddToCart(deal.id, 1);
                              setActiveTab("Cart");
                            }}
                          >
                            {qty > 0 ? "Checkout" : "Order"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: MENU (Complete Dhaba Catalog) */}
        {/* ========================================================= */}
        {activeTab === "Menu" && (
          <div className="screen-menu-view">
            {/* Horizontal Category Chips */}
            <div className="category-chips-scroll">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`menu-cat-chip ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Menu Items Grid */}
            <div className="menu-items-grid">
              {filteredItems.map(item => {
                return (
                  <div 
                    key={item.id} 
                    className="daily-deal-card menu-grid-item"
                    onClick={() => openComboScreen(item)}
                  >
                    <div className="ddc-img-holder">
                      <img 
                        src={getDishImage(item)} 
                        alt={item.name} 
                        className="ddc-dish-img"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = getFallbackDishImage(item);
                        }}
                      />
                      <span className={`veg-dot-badge ${item.veg ? 'veg' : 'non-veg'}`} />
                    </div>

                    <div className="ddc-info">
                      <h4 className="ddc-name">{item.name}</h4>
                      <span className="ddc-sub">{item.category || "Chef Special"}</span>

                      <div className="ddc-bottom-row">
                        <span className="ddc-price">₹ {item.price}</span>
                        
                        <button 
                          className="ddc-pink-plus-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(item.id);
                          }}
                        >
                          <Plus size={16} color="#FFFFFF" strokeWidth={2.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: ORDERS (Live Tracking & History) */}
        {/* ========================================================= */}
        {activeTab === "Orders" && (
          <div className="screen-orders-view">
            <div className="subpage-header-bar">
              <button className="subpage-back-btn" onClick={() => setActiveTab("Home")}>
                <ArrowLeft size={18} color="#FF2E63" />
              </button>
              <h2 className="subpage-header-title">My Orders</h2>
              <div style={{ width: 42 }} />
            </div>

            {activeTrackingOrder ? (() => {
              const status = activeTrackingOrder.deliveryStatus || "Confirmed";
              const stages = [
                { id: "Confirmed", label: "Accepted", icon: "📋" },
                { id: "Kitchen", label: "Kitchen", icon: "👨‍🍳" },
                { id: "OutForDelivery", label: "On Road", icon: "🛵" },
                { id: "Delivered", label: "Delivered", icon: "🎉" }
              ];
              let activeIdx = 0;
              if (status === "Kitchen" || status === "Pending") activeIdx = 1;
              if (status === "OutForDelivery" || status === "Dispatched") activeIdx = 2;
              if (status === "Delivered" || status === "Completed") activeIdx = 3;
              const statusTitle = activeIdx === 3
                ? "Order Delivered"
                : activeIdx === 2
                  ? "Out for Delivery"
                  : activeIdx === 1
                    ? "Preparing in Kitchen"
                    : "Arriving in 25-30 mins";
              const progressPct = (activeIdx / (stages.length - 1)) * 100;

              return (
                <div className="live-delivery-tracker-card">
                  <div className="ldt-header">
                    <div className="ldt-top-meta">
                      <span className="pulse-green-dot">● {activeIdx === 3 ? "COMPLETED" : "LIVE TRACKING"}</span>
                      <span className="ldt-id-pill">#{activeTrackingOrder.id}</span>
                    </div>
                    <h2>{statusTitle}</h2>
                  </div>

                  {/* Stepper Progress with Connecting Track */}
                  <div className="pink-stepper-wrap">
                    <div className="pink-step-track">
                      <div className="pink-step-track-fill" style={{ width: `${progressPct}%` }} />
                    </div>
                    <div className="pink-stepper-row">
                      {stages.map((stg, idx) => (
                        <div key={stg.id} className={`pink-step-node ${idx <= activeIdx ? 'done' : ''}`}>
                          <div className="pink-step-circle">
                            <span>{stg.icon}</span>
                          </div>
                          <span className="pink-step-label">{stg.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Order Items & Total Summary inside Live Card */}
                  <div className="ldt-order-summary">
                    <span className="ldt-items-txt">
                      {activeTrackingOrder.items?.map(it => `${it.quantity}x ${it.name}`).join(', ')}
                    </span>
                    <strong className="ldt-amt-txt">
                      ₹{activeTrackingOrder.netTotal || activeTrackingOrder.total}
                    </strong>
                  </div>

                  {/* Rider Info Card */}
                  {activeTrackingOrder.deliveryPartner && (
                    <div className="rider-summary-card">
                      <div className="rsc-left">
                        <div className="rsc-avatar">
                          <Bike size={18} color="#FF2E63" />
                        </div>
                        <div className="rsc-info">
                          <strong>{activeTrackingOrder.deliveryPartner.name}</strong>
                          <p>{activeTrackingOrder.deliveryPartner.vehicle}</p>
                        </div>
                      </div>

                      <a 
                        href={`tel:${activeTrackingOrder.deliveryPartner.phone}`}
                        className="rsc-call-btn"
                      >
                        <Phone size={14} />
                        <span>Call</span>
                      </a>
                    </div>
                  )}
                </div>
              );
            })() : null}

            {/* Past Orders (excludes currently tracked live order to avoid duplication) */}
            {(() => {
              const historyOrders = pastDeliveryOrders.filter(
                o => !activeTrackingOrder || o.id !== activeTrackingOrder.id
              );

              if (!activeTrackingOrder && historyOrders.length === 0) {
                return (
                  <div className="empty-orders-view">
                    <ShoppingBag size={44} color="#CBD5E1" />
                    <h4>No orders yet</h4>
                    <p>Order delicious food from our demo menu!</p>
                    <button className="btn-pink-primary" onClick={() => setActiveTab("Menu")}>
                      Browse Menu
                    </button>
                  </div>
                );
              }

              if (historyOrders.length === 0) return null;

              return (
                <div className="past-orders-box">
                  <h3 className="pob-title">Past Orders</h3>
                  <div className="past-orders-list">
                    {historyOrders.map(ord => (
                      <div key={ord.id} className="past-order-item-card">
                        <div className="poi-top">
                          <div>
                            <strong>Order #{ord.id}</strong>
                            <small>{new Date(ord.timestamp || Date.now()).toLocaleDateString()}</small>
                          </div>
                          <span className="poi-status-tag">{ord.deliveryStatus || "Delivered"}</span>
                        </div>

                        <div className="poi-items-list">
                          {ord.items?.map((it, idx) => (
                            <span key={idx}>{it.quantity}x {it.name} </span>
                          ))}
                        </div>

                        <div className="poi-bottom">
                          <strong>Total: ₹{ord.netTotal || ord.total}</strong>
                          <button 
                            className="poi-reorder-btn"
                            onClick={() => {
                              const newCart = {};
                              ord.items?.forEach(i => { newCart[i.id] = i.quantity; });
                              setCart(newCart);
                              setActiveTab("Cart");
                            }}
                          >
                            <RotateCcw size={14} /> Reorder
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 5: ACCOUNT (Profile & Settings) */}
        {/* ========================================================= */}
        {activeTab === "Account" && (
          <div className="screen-account-view">
            <div className="subpage-header-bar">
              <button className="subpage-back-btn" onClick={() => setActiveTab("Home")}>
                <ArrowLeft size={18} color="#FF2E63" />
              </button>
              <h2 className="subpage-header-title">My Account</h2>
              <div style={{ width: 42 }} />
            </div>

            <div className="account-profile-card">
              <div className="apc-avatar">
                <User size={28} color="#FF2E63" />
              </div>
              <div className="apc-details">
                <h2>{customerName || "Guest Customer"}</h2>
                <p>{customerMobile ? `+91 ${customerMobile}` : "Add mobile for faster checkout"}</p>
                <span className="vip-badge">Gold Member</span>
              </div>
              <button
                type="button"
                className="awc-link-btn"
                onClick={() => {
                  const newName = prompt("Your Name:", customerName || "");
                  if (newName !== null && newName.trim()) setCustomerName(newName.trim());
                  const newMob = prompt("Mobile Number (10 digits):", customerMobile || "");
                  if (newMob !== null && newMob.replace(/\D/g, '').length >= 10) {
                    setCustomerMobile(newMob.replace(/\D/g, '').slice(-10));
                  }
                }}
              >
                Edit
              </button>
            </div>

            {/* Address Card */}
            <div className="account-white-card">
              <div className="awc-header">
                <div className="awc-title">
                  <MapPin size={17} color="#FF2E63" />
                  <h3>Delivery Address</h3>
                </div>
                <button className="awc-link-btn" onClick={() => setShowAddressModal(true)}>
                  {houseNo ? "Change" : "Add"}
                </button>
              </div>

              {houseNo ? (
                <div className="awc-addr-preview">
                  <span className="addr-type-chip">{addressType}</span>
                  <p>{houseNo}, {streetArea}{pincode ? ` - ${pincode}` : ""}</p>
                </div>
              ) : (
                <div className="awc-empty-addr" onClick={() => setShowAddressModal(true)}>
                  <Plus size={15} color="#FF2E63" />
                  <span>Add your delivery address</span>
                </div>
              )}
            </div>

            {/* Help & Quick Actions */}
            <div className="account-white-card">
              <h3 className="awc-section-title">Help &amp; Options</h3>
              <a href={`tel:${settings.phone || '9000000000'}`} className="awc-link-row">
                <Phone size={17} color="#10B981" />
                <span>Call Restaurant Desk ({settings.phone || '9000000000'})</span>
                <ChevronRight size={16} color="#94A3B8" />
              </a>
              <div 
                className="awc-link-row"
                onClick={() => {
                  const clean = String(settings.phone || '9000000000').replace(/\D/g, '');
                  const mob = clean.length === 10 ? `91${clean}` : clean;
                  window.open(`https://wa.me/${mob}`, '_blank');
                }}
              >
                <Send size={17} color="#25D366" />
                <span>WhatsApp Support</span>
                <ChevronRight size={16} color="#94A3B8" />
              </div>
              {onSwitchToDineIn && (
                <div className="awc-link-row" onClick={onSwitchToDineIn}>
                  <UtensilsCrossed size={17} color="#FF2E63" />
                  <span>Switch to Dine-In Menu</span>
                  <ChevronRight size={16} color="#94A3B8" />
                </div>
              )}
            </div>

            {onLogout && (
              <button type="button" className="awc-logout-btn" onClick={onLogout}>
                <LogOut size={17} />
                <span>Logout</span>
              </button>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* 🛒 SCREEN 3: CART / ORDER DETAILS */}
        {/* ========================================================= */}
        {activeTab === "Cart" && (
          <div className="screen-cart-order-details">
            {/* Header with Back button and Order details */}
            <div className="cod-header-bar">
              <button 
                className="cod-back-btn" 
                onClick={() => setActiveTab("Home")}
              >
                <ArrowLeft size={18} color="#FF2E63" />
              </button>
              <h2 className="cod-header-title">Order details</h2>
              <div style={{ width: 40 }} />
            </div>

            {cartItemCount === 0 ? (
              <div className="empty-cart-state">
                <ShoppingBag size={56} color="#CBD5E1" />
                <h3>Your cart is empty</h3>
                <p>Explore our menu and add your favorite dishes!</p>
                <button className="btn-pink-primary" onClick={() => setActiveTab("Menu")}>
                  Browse Menu
                </button>
              </div>
            ) : (
              <div className="cod-content-layout">
                {/* 1. Items List (Exact Card Style with [-] 1 [+] and Trash from Screen 3) */}
                <div className="cod-items-list">
                  {Object.entries(cart).map(([id, qty]) => {
                    const entry = resolveCartEntry(id);
                    const displayName = entry ? entry.displayName : "Special Item";
                    const displayPrice = entry ? entry.displayPrice : 0;
                    const displayImage = entry ? entry.displayImage : "";
                    const displaySub = entry ? entry.displaySub : "Special";

                    return (
                      <div key={id} className="cod-item-card">
                        <div className="cod-item-img-box">
                          <img 
                            src={displayImage} 
                            alt={displayName} 
                            className="cod-dish-thumb"
                          />
                        </div>

                        <div className="cod-item-info">
                          <h4 className="cod-item-name">{displayName}</h4>
                          <span className="cod-item-sub">{displaySub}</span>
                          <span className="cod-item-price">₹ {displayPrice}</span>
                        </div>

                        <div className="cod-item-actions">
                          {/* Stepper [-] 1 [+] */}
                          <div className="cod-stepper-pill">
                            <button 
                              className="cod-step-minus"
                              onClick={() => handleRemoveFromCart(id)}
                            >
                              <Minus size={13} color="#FF2E63" />
                            </button>
                            <span className="cod-step-qty">{qty}</span>
                            <button 
                              className="cod-step-plus"
                              onClick={() => handleAddToCart(id)}
                            >
                              <Plus size={13} color="#FF2E63" />
                            </button>
                          </div>

                          {/* Red Trash Delete Button */}
                          <button 
                            className="cod-trash-btn"
                            onClick={() => handleDeleteItem(id)}
                            aria-label="Remove item"
                          >
                            <Trash2 size={16} color="#FFFFFF" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Delivery Address Pill */}
                <div className="cod-address-pill" onClick={() => setShowAddressModal(true)}>
                  <div className="cap-left">
                    <MapPin size={18} color="#FF2E63" />
                    <div>
                      <strong>Delivering to: {addressType}</strong>
                      <p>{houseNo && streetArea ? `${houseNo}, ${streetArea}` : "Tap to set delivery address"}</p>
                    </div>
                  </div>
                  <button className="cap-change-btn">
                    {houseNo ? "Change" : "Add"}
                  </button>
                </div>

                {/* 2. 💖 PINK GRADIENT BILL CARD (Exact Match to Screen 3) */}
                <div className="pink-gradient-bill-card">
                  <div className="pgb-row">
                    <span>Sub-Total</span>
                    <span>₹ {cartSubtotal}</span>
                  </div>

                  <div className="pgb-row">
                    <span>Delivery Charge</span>
                    <span>{deliveryFee === 0 ? "FREE" : `₹ ${deliveryFee}`}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="pgb-row discount">
                      <span>Discount</span>
                      <span>-₹ {discountAmount}</span>
                    </div>
                  )}

                  <div className="pgb-dashed-line" />

                  <div className="pgb-row pgb-total-row">
                    <span>Total</span>
                    <span className="pgb-total-amount">₹ {cartNetTotal}</span>
                  </div>

                  {/* White Pill Button: "Place My Order" */}
                  <button 
                    className="pgb-place-order-btn"
                    onClick={handlePlaceOrder}
                  >
                    Place My Order
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Floating Cart Pill (Floats when in Home / Menu if items in cart) */}
      <AnimatePresence>
        {activeTab !== "Cart" && !comboDish && cartItemCount > 0 && (
          <motion.div 
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="pink-floating-cart-pill"
            onClick={() => setActiveTab("Cart")}
          >
            <div className="pfcp-inner">
              <div className="pfcp-left">
                <div className="pfcp-count-badge">
                  <ShoppingBag size={18} />
                  <span>{cartItemCount}</span>
                </div>
                <strong>₹ {cartNetTotal}</strong>
              </div>

              <div className="pfcp-right">
                <span>View Cart</span>
                <ChevronRight size={18} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================= */}
      {/* 📱 SLEEK BOTTOM NAVIGATION DOWNBAR (5 Tabs) */}
      {/* ========================================================= */}
      <nav className="pink-bottom-downbar">
        <button 
          className={`pbd-item ${activeTab === 'Home' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('Home');
            setComboDish(null);
          }}
        >
          <HomeIcon size={22} />
          <span>Home</span>
          {activeTab === 'Home' && <span className="pbd-active-dot" />}
        </button>

        <button 
          className={`pbd-item ${activeTab === 'Offer' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('Offer');
            setComboDish(null);
          }}
        >
          <Tag size={22} />
          <span>Offer</span>
          <span className="pbd-offer-dot" />
          {activeTab === 'Offer' && <span className="pbd-active-dot" />}
        </button>

        <button 
          className={`pbd-item ${activeTab === 'Menu' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('Menu');
            setComboDish(null);
          }}
        >
          <UtensilsCrossed size={22} />
          <span>Menu</span>
          {activeTab === 'Menu' && <span className="pbd-active-dot" />}
        </button>

        <button 
          className={`pbd-item ${activeTab === 'Orders' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('Orders');
            setComboDish(null);
          }}
        >
          <ShoppingBag size={22} />
          <span>Orders</span>
          {activeTrackingOrderId && <span className="pbd-live-tracker-dot" />}
          {activeTab === 'Orders' && <span className="pbd-active-dot" />}
        </button>

        <button 
          className={`pbd-item ${activeTab === 'Account' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('Account');
            setComboDish(null);
          }}
        >
          <User size={22} />
          <span>Account</span>
          {activeTab === 'Account' && <span className="pbd-active-dot" />}
        </button>
      </nav>

      {/* Address Form Sheet Modal */}
      <AnimatePresence>
        {showAddressModal && (
          <div className="modal-backdrop-address" onClick={() => setShowAddressModal(false)}>
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="address-sheet-card"
              onClick={e => e.stopPropagation()}
            >
              <div className="sheet-notch" />
              <div className="asc-header-row">
                <h3>Delivery Address</h3>
                <button className="btn-close-asc" onClick={() => setShowAddressModal(false)}>
                  <X size={18} />
                </button>
              </div>

              <div className="asc-body">
                {/* Interactive Map Pin & Auto-Fetch Bar */}
                <div className="asc-map-box">
                  <iframe
                    title="Delivery Location Map"
                    className="asc-map-frame"
                    loading="lazy"
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${mapCoords.lng - 0.008}%2C${mapCoords.lat - 0.006}%2C${mapCoords.lng + 0.008}%2C${mapCoords.lat + 0.006}&layer=mapnik&marker=${mapCoords.lat}%2C${mapCoords.lng}`}
                  />
                  <button
                    type="button"
                    className="asc-gps-btn"
                    onClick={handleUseCurrentLocation}
                    disabled={isFetchingLocation}
                  >
                    <Navigation size={13} />
                    <span>{isFetchingLocation ? "Locating..." : "Use Current GPS"}</span>
                  </button>
                </div>

                <form className="asc-map-search-row" onSubmit={handleSearchMapPlace}>
                  <Search size={14} color="#94A3B8" />
                  <input
                    type="text"
                    placeholder="Search street, area or pincode..."
                    value={mapSearchQuery}
                    onChange={e => setMapSearchQuery(e.target.value)}
                  />
                  <button type="submit" disabled={isFetchingLocation}>
                    Find
                  </button>
                </form>

                {locationStatus && (
                  <p className="asc-loc-status">{locationStatus}</p>
                )}

                {mapSuggestions.length > 0 && (
                  <div className="asc-map-suggestions">
                    {mapSuggestions.map((place, idx) => (
                      <button
                        key={place.place_id || idx}
                        type="button"
                        className="asc-suggestion-item"
                        onClick={() => {
                          applyGeocodedPlace(place.address || {}, place.display_name || "", {
                            lat: Number(Number(place.lat).toFixed(6)),
                            lng: Number(Number(place.lon).toFixed(6))
                          });
                          setMapSuggestions([]);
                          setMapSearchQuery("");
                          setLocationStatus("Address updated from selected map pin");
                        }}
                      >
                        <MapPin size={13} color="#FF2E63" />
                        <span>{place.display_name}</span>
                      </button>
                    ))}
                  </div>
                )}

                <div className="addr-tag-pills">
                  {["Home", "Work", "Other"].map(t => (
                    <button
                      key={t}
                      type="button"
                      className={`atp-btn ${addressType === t ? 'active' : ''}`}
                      onClick={() => setAddressType(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="asc-field-row-2">
                  <div className="asc-field">
                    <label>Full Name *</label>
                    <input 
                      type="text" 
                      placeholder="Your Name"
                      value={customerName}
                      onChange={e => setCustomerName(e.target.value)}
                    />
                  </div>

                  <div className="asc-field">
                    <label>Mobile (10 Digits) *</label>
                    <input 
                      type="tel" 
                      maxLength={10}
                      placeholder="e.g. 9000000000"
                      value={customerMobile}
                      onChange={e => setCustomerMobile(e.target.value.replace(/\D/g, ''))}
                    />
                  </div>
                </div>

                <div className="asc-field-row-2">
                  <div className="asc-field">
                    <label>House / Flat No. *</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Flat 302"
                      value={houseNo}
                      onChange={e => setHouseNo(e.target.value)}
                    />
                  </div>

                  <div className="asc-field">
                    <label>Pincode</label>
                    <input 
                      type="text" 
                      maxLength={6}
                      placeholder="e.g. 636001"
                      value={pincode}
                      onChange={e => setPincode(e.target.value.replace(/\D/g, ''))}
                    />
                  </div>
                </div>

                <div className="asc-field">
                  <label>Street / Area / Landmark *</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Near Central Plaza, Demo Road"
                    value={streetArea}
                    onChange={e => setStreetArea(e.target.value)}
                  />
                </div>

                <button 
                  type="button"
                  className="btn-save-address-pink"
                  onClick={() => {
                    if (!customerMobile || customerMobile.trim().length !== 10) {
                      alert("Please provide a valid 10-digit mobile number!");
                      return;
                    }
                    if (!houseNo.trim() || !streetArea.trim()) {
                      alert("Please provide complete house and street area!");
                      return;
                    }
                    persistDeliveryAddress();
                    setLocationStatus("");
                    setMapSuggestions([]);
                    setShowAddressModal(false);
                  }}
                >
                  Save & Confirm Address
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================= */}
      {/* 🎨 COMPLETE COMPONENT STYLES */}
      {/* ========================================================= */}
      <style>{`
        .pink-theme-app-container,
        .pink-theme-app-container *,
        .pink-theme-app-container h1,
        .pink-theme-app-container h2,
        .pink-theme-app-container h3,
        .pink-theme-app-container h4,
        .pink-theme-app-container h5,
        .pink-theme-app-container h6,
        .pink-theme-app-container p,
        .pink-theme-app-container span,
        .pink-theme-app-container button,
        .pink-theme-app-container input {
          font-family: -apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif !important;
        }

        .pink-theme-app-container,
        .pink-theme-app-container * {
          box-sizing: border-box;
        }

        .pink-theme-app-container {
          min-height: 100vh;
          width: 100%;
          overflow-x: hidden;
          background: #FAFAFC;
          color: #1E293B;
          padding-bottom: 90px;
          max-width: 520px;
          margin: 0 auto;
          position: relative;
          box-shadow: 0 0 50px rgba(0, 0, 0, 0.05);
        }

        /* ------------------------------------------------------------- */
        /* 🌟 PAGE 1: WELCOME SPLASH SCREEN (media_1794039423197_1e6e0fc1.png) */
        /* ------------------------------------------------------------- */
        .welcome-splash-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: #FFFFFF;
          z-index: 3000;
          display: flex;
          flex-direction: column;
          max-width: 520px;
          margin: 0 auto;
          overflow: hidden;
        }

        .wso-image-wrapper {
          position: relative;
          width: 100%;
          height: 56vh;
          overflow: hidden;
        }

        .wso-chicken-wings-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        .wso-bottom-gradient-fade {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 160px;
          background: linear-gradient(to bottom, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.8) 55%, #FFFFFF 100%);
        }

        .wso-content-area {
          flex: 1;
          background: #FFFFFF;
          padding: 20px 28px 40px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .wso-title-delicious {
          font-size: 2.8rem;
          font-weight: 800;
          line-height: 1.15;
          color: #0F172A;
          margin: 0 0 14px;
          letter-spacing: -0.025em;
        }

        .wso-description-text {
          font-size: 0.95rem;
          color: #64748B;
          line-height: 1.5;
          margin: 0 0 30px;
          max-width: 300px;
          font-weight: 500;
        }

        .wso-buttons-flex-row {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .wso-purple-start-btn {
          flex: 1;
          background: #7C3AED;
          color: #FFFFFF;
          border: none;
          padding: 16px 28px;
          border-radius: 50px;
          font-size: 1.05rem;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(124, 58, 237, 0.4);
          transition: transform 0.15s, background 0.15s;
        }

        .wso-purple-start-btn:active {
          transform: scale(0.97);
          background: #6D28D9;
        }

        .wso-coral-play-circle-btn {
          width: 54px;
          height: 54px;
          border-radius: 50%;
          background: #FF4757;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(255, 71, 87, 0.4);
          transition: transform 0.15s;
          flex-shrink: 0;
        }

        .wso-coral-play-circle-btn:active {
          transform: scale(0.92);
        }

        /* ------------------------------------------------------------- */
        /* 🍗 PAGE 2: DISH COMBO CHECKOUT (media_1794039438898_30001ef8.png) */
        /* ------------------------------------------------------------- */
        .combo-screen-fullscreen-modal {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 66px;
          background: #FFFFFF;
          z-index: 1100;
          display: flex;
          flex-direction: column;
          max-width: 520px;
          margin: 0 auto;
          overflow-y: auto;
          scrollbar-width: none;
        }

        .combo-screen-fullscreen-modal::-webkit-scrollbar {
          display: none;
        }

        .cs-top-dish-photo-box {
          position: relative;
          width: 100%;
          height: 26vh;
          min-height: 170px;
          max-height: 215px;
          background: #0F172A;
          flex-shrink: 0;
        }

        .cs-dish-cover-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .cs-back-translucent-btn {
          position: absolute;
          top: 16px;
          left: 16px;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.45);
          backdrop-filter: blur(4px);
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .cs-details-sheet {
          flex: 1;
          background: #FFFFFF;
          border-radius: 24px 24px 0 0;
          margin-top: -20px;
          position: relative;
          z-index: 5;
          padding: 18px 18px 24px;
          display: flex;
          flex-direction: column;
        }

        .cs-header-info-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 14px;
        }

        .cs-header-left {
          flex: 1;
          min-width: 0;
        }

        .cs-dish-headline {
          font-size: 1.15rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0 0 2px;
        }

        .cs-restaurant-sublabel {
          font-size: 0.78rem;
          color: #94A3B8;
          display: block;
          margin-bottom: 10px;
        }

        .cs-stepper-pill-box {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          padding: 6px 14px;
          border-radius: 50px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.03);
        }

        .cs-stp-btn {
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2px;
        }

        .cs-stp-val {
          font-size: 0.95rem;
          font-weight: 800;
          color: #0F172A;
          min-width: 14px;
          text-align: center;
        }

        .cs-price-outline-box {
          border: 1.5px solid #D1FAE5;
          padding: 8px 14px;
          border-radius: 12px;
          background: #ECFDF5;
          flex-shrink: 0;
        }

        .cs-price-green-text {
          color: #059669;
          font-size: 1.1rem;
          font-weight: 800;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }

        .cs-addons-heading {
          font-size: 0.76rem;
          font-weight: 800;
          color: #64748B;
          text-transform: uppercase;
          letter-spacing: 0.3px;
          margin-bottom: 8px;
        }

        /* Add-ons list */
        .cs-addons-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 14px;
        }

        .cs-addon-item-card {
          background: #FAFAFC;
          border: 1px solid #EEF2F6;
          border-radius: 14px;
          padding: 8px 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          transition: all 0.2s;
        }

        .cs-addon-item-card.active {
          background: #FFFFFF;
          border-color: #10B981;
          box-shadow: 0 4px 14px rgba(16, 185, 129, 0.12);
        }

        .cs-addon-left-col {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .cs-addon-thumb-ring {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          overflow: hidden;
          background: #F1F5F9;
        }

        .cs-addon-thumb-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .cs-addon-title {
          font-size: 0.92rem;
          font-weight: 700;
          color: #1E293B;
        }

        .cs-addon-right-col {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .cs-addon-price-mint {
          font-size: 0.92rem;
          font-weight: 800;
          color: #10B981;
        }

        .cs-checkbox-bubble {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          border: 2px solid #CBD5E1;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .cs-checkbox-bubble.checked {
          background: #10B981;
          border-color: #10B981;
        }

        .cs-dashed-line-divider {
          border-top: 1.5px dashed #E2E8F0;
          margin: 10px 0 16px;
        }

        .cs-total-summary-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }

        .cs-total-text {
          font-size: 1rem;
          font-weight: 800;
          color: #0F172A;
        }

        .cs-total-green-amount {
          font-size: 1.2rem;
          font-weight: 800;
          color: #059669;
          font-variant-numeric: tabular-nums;
        }

        .cs-checkout-coral-pill-btn {
          width: 100%;
          background: #FF2E63;
          color: #FFFFFF;
          border: none;
          padding: 14px;
          border-radius: 50px;
          font-size: 0.98rem;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 6px 20px rgba(255, 46, 99, 0.35);
          transition: transform 0.15s;
        }

        .cs-checkout-coral-pill-btn:active {
          transform: scale(0.98);
        }

        .csmb-icon-btn {
          background: none;
          border: none;
          padding: 8px 16px;
          cursor: pointer;
        }

        .csmb-icon-btn.active-pill {
          background: #F1F5F9;
          border-radius: 14px;
        }

        /* ------------------------------------------------------------- */
        /* FEATURED COMBO BANNER IN HOME */
        /* ------------------------------------------------------------- */
        .featured-combo-promo-strip {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 14px 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 22px;
          border: 1px solid #F1F5F9;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.03);
          cursor: pointer;
          transition: transform 0.2s;
        }

        .featured-combo-promo-strip:hover {
          transform: translateY(-2px);
        }

        .fcps-tag {
          font-size: 0.68rem;
          font-weight: 800;
          color: #7C3AED;
          background: #F5F3FF;
          padding: 2px 8px;
          border-radius: 4px;
          display: inline-block;
          margin-bottom: 4px;
        }

        .fcps-left h3 {
          font-size: 1rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0 0 2px;
        }

        .fcps-left p {
          font-size: 0.75rem;
          color: #64748B;
          margin: 0;
        }

        .fcps-open-btn {
          background: #FF2E63;
          color: white;
          border: none;
          padding: 8px 14px;
          border-radius: 50px;
          font-size: 0.78rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          gap: 4px;
          cursor: pointer;
        }

        /* ------------------------------------------------------------- */
        /* TOP HEADER (SEARCH & FILTERS) */
        /* ------------------------------------------------------------- */
        .pink-top-header {
          padding: 12px 14px 8px;
          background: #FAFAFC;
        }

        .pth-search-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .pth-search-input-wrapper {
          flex: 1;
          min-width: 0;
          background: #FFFFFF;
          border-radius: 14px;
          display: flex;
          align-items: center;
          padding: 0 14px;
          height: 44px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
          border: 1px solid #EEF2F6;
        }

        .search-gray-icon {
          color: #94A3B8;
          margin-right: 12px;
          flex-shrink: 0;
        }

        .pth-search-input-wrapper input {
          border: none;
          outline: none;
          background: transparent;
          width: 100%;
          font-size: 0.92rem;
          color: #1E293B;
          font-weight: 500;
        }

        .pth-search-input-wrapper input::placeholder {
          color: #CBD5E1;
          font-weight: 400;
        }

        .btn-clear-q {
          background: none;
          border: none;
          color: #94A3B8;
          cursor: pointer;
        }

        .pth-pink-filter-btn {
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          border-radius: 14px;
          background: linear-gradient(135deg, #FF2E63 0%, #FF4D79 100%);
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(255, 46, 99, 0.3);
          transition: transform 0.2s;
        }

        .pth-pink-filter-btn:active {
          transform: scale(0.95);
        }

        .filter-chips-expandable {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 7px;
          padding-top: 10px;
          overflow: hidden;
        }

        .quick-pill {
          background: #FFFFFF;
          border: 1.5px solid #E2E8F0;
          padding: 7px 10px;
          border-radius: 10px;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
          color: #475569;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          white-space: nowrap;
        }

        .qp-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .qp-dot.veg { background: #16A34A; }
        .qp-dot.non-veg { background: #DC2626; }

        .quick-pill.active {
          background: #FF2E63;
          color: white;
          border-color: #FF2E63;
        }

        .quick-pill.active .qp-dot {
          background: #FFFFFF;
        }

        /* ------------------------------------------------------------- */
        /* HERO SPECIAL DEAL BANNER */
        /* ------------------------------------------------------------- */
        .screen-home-view {
          padding: 6px 20px 20px;
        }

        .active-order-floating-pill {
          background: #EFF6FF;
          border: 1px solid #BFDBFE;
          padding: 10px 14px;
          border-radius: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
          cursor: pointer;
          color: #1E40AF;
        }

        .aofp-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .aofp-left strong {
          display: block;
          font-size: 0.85rem;
        }

        .aofp-left small {
          font-size: 0.72rem;
          opacity: 0.85;
        }

        .anim-bike {
          animation: bounce 1s infinite alternate;
        }

        @keyframes bounce {
          from { transform: translateY(0); }
          to { transform: translateY(-3px); }
        }

        .special-deal-banner-card {
          background: linear-gradient(135deg, #FF2E63 0%, #FF4572 100%);
          border-radius: 26px;
          padding: 18px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          overflow: visible;
          margin-bottom: 20px;
          box-shadow: 0 12px 28px rgba(255, 46, 99, 0.28);
        }

        .sdb-dish-left {
          width: 44%;
          display: flex;
          justify-content: center;
        }

        .sdb-popping-dish-img {
          width: 120px;
          height: 120px;
          object-fit: cover;
          border-radius: 50%;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
          border: 3px solid rgba(255, 255, 255, 0.6);
          transform: scale(1.08);
        }

        .sdb-content-right {
          width: 54%;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          color: #FFFFFF;
        }

        .sdb-tag {
          font-size: 0.82rem;
          font-weight: 600;
          opacity: 0.95;
          letter-spacing: -0.01em;
        }

        .sdb-month-title {
          font-size: 1.35rem;
          font-weight: 800;
          margin: 2px 0 12px;
          line-height: 1.15;
          color: #FFFFFF;
        }

        .sdb-buy-now-btn {
          background: #FFFFFF;
          color: #FF2E63;
          border: none;
          padding: 8px 22px;
          border-radius: 50px;
          font-size: 0.82rem;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
          transition: transform 0.15s;
        }

        .sdb-buy-now-btn:active {
          transform: scale(0.95);
        }

        /* ------------------------------------------------------------- */
        /* YOUR DAILY DEALS SECTION */
        /* ------------------------------------------------------------- */
        .home-section-container {
          margin-bottom: 26px;
        }

        .hsc-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }

        .hsc-title {
          font-size: 1.15rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0;
        }

        .hsc-see-all-link {
          background: none;
          border: none;
          color: #FF2E63;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
        }

        .daily-deals-scroll-row {
          display: flex;
          gap: 16px;
          overflow-x: auto;
          padding-bottom: 8px;
          scrollbar-width: none;
        }

        .daily-deals-scroll-row::-webkit-scrollbar {
          display: none;
        }

        .daily-deal-card {
          background: #FFFFFF;
          border-radius: 22px;
          padding: 14px;
          min-width: 155px;
          max-width: 165px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
          border: 1px solid #F8FAFC;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .daily-deal-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.06);
        }

        .ddc-img-holder {
          width: 100%;
          height: 110px;
          border-radius: 16px;
          overflow: hidden;
          background: #F1F5F9;
          position: relative;
          margin-bottom: 10px;
        }

        .ddc-dish-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .ddc-info {
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .ddc-name {
          font-size: 0.95rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0 0 2px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .ddc-sub {
          font-size: 0.72rem;
          color: #94A3B8;
          font-weight: 500;
          margin-bottom: 10px;
        }

        .ddc-bottom-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: auto;
        }

        .ddc-price {
          font-size: 0.95rem;
          font-weight: 800;
          color: #FF2E63;
        }

        .ddc-pink-plus-btn {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          background: #FF2E63;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(255, 46, 99, 0.35);
          transition: transform 0.15s;
        }

        .ddc-pink-plus-btn:active {
          transform: scale(0.9);
        }

        /* ------------------------------------------------------------- */
        /* TOP OF THE WEEK SECTION */
        /* ------------------------------------------------------------- */
        .top-week-card {
          background: #FFFFFF;
          border-radius: 22px;
          padding: 14px 18px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
          border: 1px solid #F8FAFC;
          cursor: pointer;
          transition: transform 0.2s;
        }

        .top-week-card:hover {
          transform: translateY(-2px);
        }

        .twc-left-dish {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }

        .twc-round-bowl-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .twc-center-info {
          flex: 1;
        }

        .twc-title {
          font-size: 0.95rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0 0 4px;
        }

        .twc-price {
          font-size: 0.88rem;
          font-weight: 700;
          color: #64748B;
          display: block;
          margin-bottom: 4px;
        }

        .twc-free-delivery-tag {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.72rem;
          font-weight: 700;
          color: #EA580C;
        }

        .twc-right-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .twc-heart-btn {
          background: none;
          border: none;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .twc-pink-plus-btn {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: #FF2E63;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(255, 46, 99, 0.35);
        }

        /* ------------------------------------------------------------- */
        /* CART / ORDER DETAILS (Screen 3) */
        /* ------------------------------------------------------------- */
        .screen-cart-order-details {
          padding: 20px 20px 30px;
        }

        .cod-header-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
        }

        .cod-back-btn {
          width: 42px;
          height: 42px;
          border-radius: 14px;
          background: #FFFFFF;
          border: 1px solid #F1F5F9;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
        }

        .cod-header-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: #10B981;
          margin: 0;
          letter-spacing: -0.01em;
        }

        .cod-items-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-bottom: 20px;
        }

        .cod-item-card {
          background: #FFFFFF;
          border-radius: 22px;
          padding: 12px 14px;
          display: flex;
          align-items: center;
          gap: 14px;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.03);
          border: 1px solid #F8FAFC;
        }

        .cod-item-img-box {
          width: 54px;
          height: 54px;
          border-radius: 16px;
          overflow: hidden;
          background: #F1F5F9;
          flex-shrink: 0;
        }

        .cod-dish-thumb {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .cod-item-info {
          flex: 1;
        }

        .cod-item-name {
          font-size: 0.95rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0 0 2px;
        }

        .cod-item-sub {
          font-size: 0.7rem;
          color: #94A3B8;
          display: block;
          margin-bottom: 4px;
        }

        .cod-item-price {
          font-size: 0.92rem;
          font-weight: 800;
          color: #FF2E63;
        }

        .cod-item-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .cod-stepper-pill {
          background: #FFF0F3;
          border-radius: 50px;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 4px 10px;
        }

        .cod-step-minus,
        .cod-step-plus {
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cod-step-qty {
          font-size: 0.85rem;
          font-weight: 800;
          color: #0F172A;
        }

        .cod-trash-btn {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          background: #EF4444;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 10px rgba(239, 68, 68, 0.3);
        }

        .cod-address-pill {
          background: #FFFFFF;
          border-radius: 18px;
          padding: 12px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          border: 1px solid #F1F5F9;
          cursor: pointer;
        }

        .cap-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .cap-left strong {
          font-size: 0.85rem;
          color: #0F172A;
          display: block;
        }

        .cap-left p {
          font-size: 0.72rem;
          color: #64748B;
          margin: 0;
        }

        .cap-change-btn {
          background: #FFF0F3;
          border: none;
          color: #FF2E63;
          font-size: 0.75rem;
          font-weight: 800;
          padding: 6px 12px;
          border-radius: 50px;
          cursor: pointer;
        }

        .pink-gradient-bill-card {
          background: linear-gradient(135deg, #FF2E63 0%, #D81B60 100%);
          border-radius: 28px;
          padding: 24px;
          color: #FFFFFF;
          box-shadow: 0 14px 35px rgba(255, 46, 99, 0.35);
        }

        .pgb-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.92rem;
          font-weight: 600;
          margin-bottom: 10px;
          opacity: 0.95;
        }

        .pgb-row.discount {
          color: #FEF08A;
        }

        .pgb-dashed-line {
          border-top: 1.5px dashed rgba(255, 255, 255, 0.35);
          margin: 14px 0 16px;
        }

        .pgb-total-row {
          font-size: 1.25rem;
          font-weight: 800;
          opacity: 1;
          margin-bottom: 22px;
        }

        .pgb-total-amount {
          font-size: 1.35rem;
          letter-spacing: -0.01em;
        }

        .pgb-place-order-btn {
          width: 100%;
          background: #FFFFFF;
          color: #FF2E63;
          border: none;
          padding: 16px;
          border-radius: 50px;
          font-size: 1.05rem;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
          transition: transform 0.15s;
        }

        .pgb-place-order-btn:active {
          transform: scale(0.98);
        }

        /* ------------------------------------------------------------- */
        /* OTHER SCREENS: OFFERS, MENU, ORDERS, ACCOUNT */
        /* ------------------------------------------------------------- */
        .pink-page-title-banner {
          margin-bottom: 20px;
        }

        .pink-page-title-banner h2 {
          font-size: 1.35rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0 0 4px;
        }

        .pink-page-title-banner p {
          font-size: 0.82rem;
          color: #64748B;
          margin: 0;
        }

        .screen-offers-view,
        .screen-menu-view,
        .screen-orders-view,
        .screen-account-view {
          padding: 8px 14px 20px;
          max-width: 100%;
        }

        .offer-filter-pills {
          display: flex;
          gap: 7px;
          overflow-x: auto;
          padding-bottom: 12px;
          scrollbar-width: none;
        }

        .offer-filter-pills::-webkit-scrollbar {
          display: none;
        }

        .deal-orders-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .deal-order-card {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 11px;
          border: 1px solid #EEF2F6;
          box-shadow: 0 2px 10px rgba(15, 23, 42, 0.03);
          display: flex;
          gap: 11px;
          align-items: center;
        }

        .doc-thumb-wrap {
          width: 84px;
          height: 84px;
          border-radius: 12px;
          overflow: hidden;
          position: relative;
          background: #F1F5F9;
          flex-shrink: 0;
        }

        .doc-thumb-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .doc-body {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 4px;
        }

        .doc-top-badges {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .doc-cat-tag {
          font-size: 0.65rem;
          font-weight: 700;
          color: #64748B;
          background: #F1F5F9;
          padding: 2px 7px;
          border-radius: 999px;
        }

        .doc-save-tag {
          font-size: 0.65rem;
          font-weight: 800;
          color: #16A34A;
          background: #DCFCE7;
          padding: 2px 7px;
          border-radius: 999px;
        }

        .doc-title {
          font-size: 0.9rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0;
          line-height: 1.25;
        }

        .doc-subtitle {
          font-size: 0.72rem;
          color: #64748B;
          margin: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .doc-bottom-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          margin-top: 4px;
        }

        .doc-price-group {
          display: flex;
          align-items: baseline;
          gap: 5px;
          flex-shrink: 0;
        }

        .doc-offer-price {
          font-size: 0.98rem;
          font-weight: 800;
          color: #FF2E63;
          font-variant-numeric: tabular-nums;
        }

        .doc-orig-price {
          font-size: 0.72rem;
          color: #94A3B8;
          text-decoration: line-through;
          font-variant-numeric: tabular-nums;
        }

        .doc-actions {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .doc-add-btn {
          background: #FFF0F3;
          color: #FF2E63;
          border: 1px solid #FECDD3;
          padding: 6px 10px;
          border-radius: 9px;
          font-size: 0.74rem;
          font-weight: 800;
          cursor: pointer;
          white-space: nowrap;
        }

        .doc-stepper {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #FFF0F3;
          border: 1px solid #FECDD3;
          padding: 3px 6px;
          border-radius: 9px;
        }

        .doc-stepper button {
          width: 20px;
          height: 20px;
          border: none;
          border-radius: 6px;
          background: #FFFFFF;
          color: #FF2E63;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .doc-stepper span {
          font-size: 0.78rem;
          font-weight: 800;
          color: #0F172A;
          min-width: 14px;
          text-align: center;
        }

        .doc-order-btn {
          background: #FF2E63;
          color: #FFFFFF;
          border: none;
          padding: 6px 12px;
          border-radius: 9px;
          font-size: 0.74rem;
          font-weight: 800;
          cursor: pointer;
          white-space: nowrap;
        }
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .btn-copy-voucher,
        .btn-apply-voucher {
          border: none;
          padding: 6px 14px;
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 800;
          cursor: pointer;
        }

        .btn-copy-voucher {
          background: #F1F5F9;
          color: #475569;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .btn-apply-voucher {
          background: #FF2E63;
          color: white;
        }

        .btn-apply-voucher.applied {
          background: #10B981;
        }

        /* Menu Grid */
        .category-chips-scroll {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 14px;
          scrollbar-width: none;
        }

        .category-chips-scroll::-webkit-scrollbar {
          display: none;
        }

        .menu-cat-chip {
          background: #FFFFFF;
          border: 1px solid #EEF2F6;
          padding: 7px 14px;
          border-radius: 50px;
          font-size: 0.78rem;
          font-weight: 700;
          color: #64748B;
          white-space: nowrap;
          cursor: pointer;
        }

        .menu-cat-chip.active {
          background: #FF2E63;
          color: white;
          border-color: #FF2E63;
        }

        .menu-items-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          width: 100%;
        }

        .menu-grid-item {
          width: 100%;
          max-width: 100% !important;
          min-width: 0 !important;
          padding: 10px;
          border-radius: 16px;
        }

        .menu-grid-item .ddc-img-holder {
          height: 98px;
          border-radius: 12px;
          margin-bottom: 8px;
        }

        .menu-grid-item .ddc-name {
          font-size: 0.88rem;
        }

        .menu-grid-item .ddc-sub {
          margin-bottom: 6px;
        }

        .veg-dot-badge {
          position: absolute;
          top: 8px;
          left: 8px;
          width: 12px;
          height: 12px;
          border-radius: 3px;
          border: 2px solid;
          background: white;
        }

        .veg-dot-badge.veg {
          border-color: #10B981;
        }

        .veg-dot-badge.non-veg {
          border-color: #EF4444;
        }

        /* Orders */
        .live-delivery-tracker-card {
          background: #FFFFFF;
          border-radius: 18px;
          padding: 16px;
          margin-bottom: 16px;
          box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
          border: 1px solid #EEF2F6;
        }

        .ldt-top-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        }

        .ldt-id-pill {
          font-size: 0.72rem;
          font-weight: 700;
          color: #64748B;
          background: #F1F5F9;
          padding: 2px 8px;
          border-radius: 999px;
        }

        .ldt-header h2 {
          font-size: 1.15rem;
          font-weight: 800;
          color: #0F172A;
          margin: 6px 0 0;
        }

        .pulse-green-dot {
          color: #10B981;
          font-size: 0.72rem;
          font-weight: 800;
        }

        .pink-stepper-wrap {
          position: relative;
          margin: 16px 0 14px;
        }

        .pink-step-track {
          position: absolute;
          top: 20px;
          left: 12%;
          right: 12%;
          height: 3px;
          background: #E2E8F0;
          border-radius: 999px;
          z-index: 1;
        }

        .pink-step-track-fill {
          height: 100%;
          background: #FF2E63;
          border-radius: 999px;
          transition: width 0.3s ease;
        }

        .pink-stepper-row {
          position: relative;
          z-index: 2;
          display: flex;
          justify-content: space-between;
        }

        .pink-step-node {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
          flex: 1;
        }

        .pink-step-circle {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #F8FAFC;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.05rem;
          border: 2px solid #E2E8F0;
        }

        .pink-step-node.done .pink-step-circle {
          background: #FFF0F3;
          border-color: #FF2E63;
        }

        .pink-step-label {
          font-size: 0.7rem;
          font-weight: 700;
          color: #64748B;
        }

        .pink-step-node.done .pink-step-label {
          color: #0F172A;
        }

        .ldt-order-summary {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          background: #F8FAFC;
          border: 1px solid #EEF2F6;
          border-radius: 12px;
          padding: 9px 12px;
          margin-bottom: 10px;
        }

        .ldt-items-txt {
          font-size: 0.78rem;
          font-weight: 600;
          color: #334155;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .ldt-amt-txt {
          font-size: 0.92rem;
          font-weight: 800;
          color: #FF2E63;
          white-space: nowrap;
          flex-shrink: 0;
          font-variant-numeric: tabular-nums;
        }

        .rider-summary-card {
          background: #FAFAFC;
          border: 1px solid #EEF2F6;
          border-radius: 14px;
          padding: 10px 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        }

        .rsc-left {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }

        .rsc-info {
          min-width: 0;
        }

        .rsc-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #FFF0F3;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .rsc-left strong {
          display: block;
          font-size: 0.86rem;
          font-weight: 800;
          color: #0F172A;
        }

        .rsc-left p {
          font-size: 0.71rem;
          color: #64748B;
          margin: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .rsc-call-btn {
          background: #10B981;
          color: white;
          text-decoration: none;
          padding: 7px 13px;
          border-radius: 999px;
          font-size: 0.74rem;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          flex-shrink: 0;
        }

        /* ------------------------------------------------------------- */
        /* SUBPAGE HEADER BAR (Offers, Orders, Account, Cart) */
        /* ------------------------------------------------------------- */
        .subpage-header-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 0 18px;
        }

        .subpage-back-btn {
          width: 42px;
          height: 42px;
          border-radius: 14px;
          background: #FFFFFF;
          border: 1px solid #F1F5F9;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
          transition: transform 0.15s;
        }

        .subpage-back-btn:active {
          transform: scale(0.95);
        }

        .subpage-header-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0;
          letter-spacing: -0.01em;
        }

        /* ------------------------------------------------------------- */
        /* ORDER HISTORY & EMPTY STATES */
        /* ------------------------------------------------------------- */
        .past-orders-box {
          margin-top: 10px;
        }

        .pob-title {
          font-size: 1.2rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0 0 16px;
          letter-spacing: -0.01em;
        }

        .empty-orders-view,
        .empty-cart-state {
          text-align: center;
          padding: 44px 24px;
          background: #FFFFFF;
          border-radius: 26px;
          border: 1px solid #F1F5F9;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.03);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          margin: 16px 0;
        }

        .empty-orders-view h4,
        .empty-cart-state h3 {
          font-size: 1.25rem;
          font-weight: 800;
          color: #0F172A;
          margin: 16px 0 6px;
        }

        .empty-orders-view p,
        .empty-cart-state p {
          font-size: 0.88rem;
          color: #64748B;
          margin: 0 0 22px;
          max-width: 260px;
          line-height: 1.5;
        }

        .btn-pink-primary {
          background: #FF2E63 !important;
          color: #FFFFFF !important;
          border: none !important;
          padding: 13px 32px !important;
          border-radius: 50px !important;
          font-size: 0.95rem !important;
          font-weight: 800 !important;
          cursor: pointer !important;
          box-shadow: 0 8px 24px rgba(255, 46, 99, 0.4) !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 8px !important;
          transition: transform 0.15s, box-shadow 0.15s !important;
        }

        .btn-pink-primary:hover {
          background: #E01E53 !important;
          box-shadow: 0 10px 28px rgba(255, 46, 99, 0.5) !important;
        }

        .btn-pink-primary:active {
          transform: scale(0.96) !important;
        }

        .past-orders-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .past-order-item-card {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 16px;
          border: 1px solid #F1F5F9;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.02);
        }

        .poi-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 10px;
        }

        .poi-top strong {
          display: block;
          font-size: 0.95rem;
          color: #0F172A;
        }

        .poi-top small {
          font-size: 0.75rem;
          color: #94A3B8;
        }

        .poi-status-tag {
          font-size: 0.72rem;
          font-weight: 800;
          padding: 4px 10px;
          border-radius: 50px;
          background: #ECFDF5;
          color: #059669;
        }

        .poi-items-list {
          font-size: 0.82rem;
          color: #475569;
          line-height: 1.4;
          padding: 8px 0;
          border-top: 1px dashed #F1F5F9;
          border-bottom: 1px dashed #F1F5F9;
          margin-bottom: 10px;
        }

        .poi-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .poi-bottom strong {
          font-size: 1rem;
          color: #FF2E63;
        }

        .poi-reorder-btn {
          background: #FFF0F3;
          color: #FF2E63;
          border: none;
          padding: 6px 14px;
          border-radius: 50px;
          font-size: 0.78rem;
          font-weight: 800;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }

        .poi-reorder-btn:hover {
          background: #FFE2E7;
        }

        /* Account */
        .account-profile-card {
          background: #FFFFFF;
          border-radius: 18px;
          padding: 14px 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
          border: 1px solid #EEF2F6;
          box-shadow: 0 2px 10px rgba(0,0,0,0.02);
        }

        .apc-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: #FFF0F3;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .apc-details {
          flex: 1;
          min-width: 0;
        }

        .apc-details h2 {
          font-size: 1rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0 0 2px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .apc-details p {
          font-size: 0.76rem;
          color: #64748B;
          margin: 0 0 5px;
        }

        .vip-badge {
          background: #FEF3C7;
          color: #B45309;
          font-size: 0.66rem;
          font-weight: 800;
          padding: 2px 8px;
          border-radius: 999px;
          display: inline-block;
        }

        .account-white-card {
          background: #FFFFFF;
          border-radius: 18px;
          padding: 14px 16px;
          margin-bottom: 12px;
          border: 1px solid #EEF2F6;
          box-shadow: 0 2px 10px rgba(0,0,0,0.02);
        }

        .awc-section-title {
          font-size: 0.92rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0 0 6px;
        }

        .awc-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .awc-title {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .awc-title h3 {
          font-size: 0.92rem;
          font-weight: 800;
          margin: 0;
          color: #0F172A;
        }

        .awc-link-btn {
          background: #FFF0F3;
          border: none;
          color: #FF2E63;
          padding: 5px 10px;
          border-radius: 8px;
          font-size: 0.74rem;
          font-weight: 800;
          cursor: pointer;
          flex-shrink: 0;
        }

        .awc-empty-addr {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #FAFAFC;
          border: 1px dashed #E2E8F0;
          border-radius: 10px;
          padding: 10px 12px;
          font-size: 0.82rem;
          font-weight: 600;
          color: #64748B;
          cursor: pointer;
        }

        .awc-addr-preview p {
          margin: 6px 0 0;
          font-size: 0.82rem;
          color: #334155;
          line-height: 1.4;
        }

        .awc-link-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 11px 0;
          border-bottom: 1px solid #F1F5F9;
          text-decoration: none;
          color: #1E293B;
          font-size: 0.86rem;
          font-weight: 600;
          cursor: pointer;
        }

        .awc-link-row > span {
          flex: 1;
          text-align: left;
        }

        .awc-link-row:last-child {
          border-bottom: none;
          padding-bottom: 2px;
        }

        .awc-logout-btn {
          width: 100%;
          background: #FEF2F2;
          color: #DC2626;
          border: 1px solid #FECACA;
          border-radius: 14px;
          padding: 12px 16px;
          font-size: 0.9rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
        }

        /* ------------------------------------------------------------- */
        /* FLOATING CART PILL */
        /* ------------------------------------------------------------- */
        .pink-floating-cart-pill {
          position: fixed;
          bottom: 74px;
          left: 20px;
          right: 20px;
          max-width: 480px;
          margin: 0 auto;
          z-index: 1050;
        }

        .pfcp-inner {
          background: #10B981;
          color: white;
          padding: 14px 20px;
          border-radius: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 10px 28px rgba(16, 185, 129, 0.4);
          cursor: pointer;
          transition: transform 0.2s;
        }

        .pfcp-inner:hover {
          transform: scale(1.02);
        }

        .pfcp-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .pfcp-count-badge {
          background: rgba(255, 255, 255, 0.25);
          padding: 4px 10px;
          border-radius: 50px;
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: 800;
        }

        .pfcp-right {
          display: flex;
          align-items: center;
          gap: 4px;
          font-weight: 800;
        }

        /* ------------------------------------------------------------- */
        /* 📱 BOTTOM NAVIGATION DOWNBAR */
        /* ------------------------------------------------------------- */
        .pink-bottom-downbar {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          max-width: 520px;
          margin: 0 auto;
          background: #FFFFFF;
          border-top: 1px solid #F1F5F9;
          display: flex;
          justify-content: space-around;
          align-items: center;
          padding: 10px 14px 14px;
          z-index: 1200;
          box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.04);
        }

        .pbd-item {
          background: none;
          border: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3px;
          color: #94A3B8;
          cursor: pointer;
          position: relative;
          padding: 4px 10px;
          flex: 1;
          transition: color 0.2s;
        }

        .pbd-item span {
          font-size: 0.68rem;
          font-weight: 700;
        }

        .pbd-item.active {
          color: #FF2E63;
        }

        .pbd-active-dot {
          width: 4px;
          height: 4px;
          background: #FF2E63;
          border-radius: 50%;
          position: absolute;
          bottom: -4px;
        }

        .pbd-offer-dot {
          position: absolute;
          top: 3px;
          right: calc(50% - 15px);
          width: 7px;
          height: 7px;
          background: #FF2E63;
          border-radius: 50%;
          border: 1.5px solid #FFFFFF;
        }

        .pbd-live-tracker-dot {
          position: absolute;
          top: 4px;
          right: 30%;
          width: 8px;
          height: 8px;
          background: #10B981;
          border-radius: 50%;
          border: 2px solid white;
        }

        /* ------------------------------------------------------------- */
        /* MODAL BACKDROP & SHEETS */
        /* ------------------------------------------------------------- */
        .modal-backdrop-address {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          z-index: 2500;
          display: flex;
          align-items: flex-end;
          justify-content: center;
        }

        .address-sheet-card {
          background: #FFFFFF;
          width: 100%;
          max-width: 520px;
          max-height: 90dvh;
          overflow-y: auto;
          border-radius: 28px 28px 0 0;
          padding: 16px 18px 26px;
          box-shadow: 0 -10px 40px rgba(0,0,0,0.2);
        }

        .asc-map-box {
          position: relative;
          width: 100%;
          height: 145px;
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid #E2E8F0;
          background: #F1F5F9;
          margin-bottom: 8px;
        }

        .asc-map-frame {
          width: 100%;
          height: 100%;
          border: none;
          display: block;
        }

        .asc-gps-btn {
          position: absolute;
          bottom: 8px;
          right: 8px;
          background: #FFFFFF;
          color: #FF2E63;
          border: 1px solid #FECDD3;
          border-radius: 999px;
          padding: 6px 11px;
          font-size: 0.74rem;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          cursor: pointer;
          box-shadow: 0 3px 10px rgba(15, 23, 42, 0.16);
        }

        .asc-gps-btn:disabled {
          opacity: 0.7;
          cursor: wait;
        }

        .asc-map-search-row {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 12px;
          padding: 4px 6px 4px 10px;
          margin-bottom: 6px;
        }

        .asc-map-search-row input {
          flex: 1;
          min-width: 0;
          border: none;
          background: transparent;
          font-size: 0.8rem;
          color: #0F172A;
          outline: none;
          padding: 6px 0;
        }

        .asc-map-search-row button {
          background: #0F172A;
          color: #FFFFFF;
          border: none;
          padding: 6px 11px;
          border-radius: 8px;
          font-size: 0.74rem;
          font-weight: 800;
          cursor: pointer;
          flex-shrink: 0;
        }

        .asc-loc-status {
          font-size: 0.72rem;
          font-weight: 700;
          color: #0284C7;
          margin: 2px 0 8px;
        }

        .asc-map-suggestions {
          display: flex;
          flex-direction: column;
          gap: 4px;
          margin-bottom: 10px;
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 12px;
          padding: 6px;
          max-height: 130px;
          overflow-y: auto;
        }

        .asc-suggestion-item {
          background: #FFFFFF;
          border: 1px solid #EEF2F6;
          border-radius: 8px;
          padding: 7px 9px;
          display: flex;
          align-items: flex-start;
          gap: 7px;
          text-align: left;
          font-size: 0.74rem;
          font-weight: 600;
          color: #1E293B;
          cursor: pointer;
        }

        .asc-suggestion-item svg {
          flex-shrink: 0;
          margin-top: 2px;
        }

        .asc-field-row-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .sheet-notch {
          width: 44px;
          height: 5px;
          background: #E2E8F0;
          border-radius: 10px;
          margin: 0 auto 16px;
        }

        .asc-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
        }

        .asc-header-row h3 {
          font-size: 1.15rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0;
        }

        .btn-close-asc {
          background: #F1F5F9;
          border: none;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .addr-tag-pills {
          display: flex;
          gap: 10px;
          margin-bottom: 18px;
        }

        .atp-btn {
          flex: 1;
          background: #FAFAFC;
          border: 1px solid #F1F5F9;
          padding: 8px;
          border-radius: 12px;
          font-size: 0.82rem;
          font-weight: 700;
          color: #64748B;
          cursor: pointer;
        }

        .atp-btn.active {
          background: #FF2E63;
          color: white;
          border-color: #FF2E63;
        }

        .asc-field {
          margin-bottom: 14px;
        }

        .asc-field label {
          display: block;
          font-size: 0.78rem;
          font-weight: 700;
          color: #475569;
          margin-bottom: 6px;
        }

        .asc-field input {
          width: 100%;
          box-sizing: border-box;
          background: #FAFAFC;
          border: 1px solid #E2E8F0;
          padding: 12px 14px;
          border-radius: 14px;
          font-size: 0.88rem;
          color: #0F172A;
          outline: none;
        }

        .asc-field input:focus {
          border-color: #FF2E63;
          background: #FFFFFF;
        }

        .btn-save-address-pink {
          width: 100%;
          background: #FF2E63;
          color: white;
          border: none;
          padding: 15px;
          border-radius: 50px;
          font-size: 0.95rem;
          font-weight: 800;
          cursor: pointer;
          margin-top: 10px;
          box-shadow: 0 8px 20px rgba(255, 46, 99, 0.35);
        }

        /* Desktop Delivery Nav Hidden on Mobile/Tablet */
        .desktop-delivery-nav {
          display: none;
        }

        /* Desktop & Tablet ("System") Layout — Preserves <768px Mobile UI */
        @media (min-width: 768px) {
          .pink-theme-app-container {
            max-width: 1200px;
            box-shadow: none;
            background: #F8FAFC;
            padding-bottom: 110px;
          }
          .pink-top-header {
            padding: 16px 24px 10px;
          }
          .screen-home-view,
          .screen-offers-view,
          .screen-menu-view,
          .screen-orders-view,
          .screen-account-view {
            padding: 10px 24px 28px;
          }
          .screen-cart-order-details {
            max-width: 780px;
            margin: 0 auto;
            padding: 12px 24px 28px;
          }
          .special-deal-banner-card {
            padding: 26px 32px;
          }
          .menu-items-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 14px;
          }
          .menu-grid-item .ddc-img-holder {
            height: 136px;
          }
          .deal-orders-list {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 14px;
          }
          .past-orders-list {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 12px;
          }
          .pink-floating-cart-pill {
            bottom: 86px;
            max-width: 520px;
          }
          .pink-bottom-downbar {
            max-width: 560px;
            margin: 0 auto 14px;
            border-radius: 18px;
            border: 1px solid #E2E8F0;
            padding: 8px 18px 10px;
            box-shadow: 0 10px 30px rgba(15, 23, 42, 0.1);
          }
          .modal-backdrop-address {
            align-items: center;
            padding: 24px;
          }
          .address-sheet-card {
            border-radius: 24px;
            max-height: 86vh;
            box-shadow: 0 24px 60px rgba(15, 23, 42, 0.28);
          }
          .combo-screen-fullscreen-modal {
            top: 24px;
            bottom: 92px;
            max-width: 540px;
            border-radius: 24px;
            box-shadow: 0 24px 70px rgba(15, 23, 42, 0.28), 0 0 0 9999px rgba(15, 23, 42, 0.45);
          }
          .welcome-splash-overlay {
            top: 32px;
            bottom: 32px;
            max-width: 500px;
            border-radius: 28px;
            box-shadow: 0 24px 70px rgba(15, 23, 42, 0.25), 0 0 0 9999px rgba(15, 23, 42, 0.45);
          }
        }

        @media (min-width: 1024px) {
          .pink-theme-app-container {
            padding-bottom: 40px;
          }
          .desktop-delivery-nav {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            border-radius: 16px;
            padding: 10px 18px;
            margin: 14px 24px 8px;
            position: sticky;
            top: 10px;
            z-index: 1200;
            box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);
          }
          .ddn-brand {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 0.98rem;
            font-weight: 800;
            color: #0F172A;
          }
          .ddn-tabs {
            display: flex;
            align-items: center;
            gap: 6px;
          }
          .ddn-tabs button {
            border: none;
            background: transparent;
            color: #475569;
            font-size: 0.82rem;
            font-weight: 700;
            padding: 7px 13px;
            border-radius: 10px;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            cursor: pointer;
          }
          .ddn-tabs button:hover {
            background: #F8FAFC;
            color: #0F172A;
          }
          .ddn-tabs button.active {
            background: #FFF0F3;
            color: #FF2E63;
          }
          .ddn-tabs button.ddn-cart-btn {
            background: #10B981;
            color: #FFFFFF;
          }
          .pink-bottom-downbar {
            display: none !important;
          }
          .pink-floating-cart-pill {
            bottom: 24px;
          }
          .combo-screen-fullscreen-modal {
            bottom: 24px;
          }
        }

        @media (min-width: 1100px) {
          .menu-items-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 16px;
          }
          .deal-orders-list {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default OnlineDeliveryPortal;
