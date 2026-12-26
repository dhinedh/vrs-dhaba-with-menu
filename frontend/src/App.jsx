import React, { useState, useEffect, useMemo } from 'react';
import { 
  Plus, 
  Minus, 
  X, 
  CheckCircle2, 
  LogOut, 
  Clock, 
  Table, 
  UtensilsCrossed, 
  ChefHat, 
  Search, 
  ArrowRight, 
  Settings, 
  TrendingUp, 
  Package, 
  Trash2, 
  Edit2, 
  ShoppingBag,
  Users,
  MessageSquare,
  Tag as TagIcon,
  DollarSign,
  Printer,
  Send,
  CreditCard,
  Percent,
  Check,
  Box,
  QrCode,
  Bell,
  FileText,
  Bike
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import heroBg from './assets/hero-bg.png';

// Modular Feature Components
import { CustomerCRM } from './components/CustomerCRM';
import { CustomerCommunication } from './components/CustomerCommunication';
import { OffersEngine, INITIAL_OFFERS } from './components/OffersEngine';
import { LiveTableOverview } from './components/LiveTableOverview';
import { ReportsAnalytics } from './components/ReportsAnalytics';
import { ExpenseTracker, INITIAL_EXPENSES } from './components/ExpenseTracker';
import { TakeawayManagement } from './components/TakeawayManagement';
import { QRTableGenerator } from './components/QRTableGenerator';
import { CustomerAssistance } from './components/CustomerAssistance';
import { OnlineDeliveryPortal } from './components/OnlineDeliveryPortal';
import { DeliveryManagement } from './components/DeliveryManagement';
import { AdminConsole } from './components/AdminConsole';
import { KitchenConsole } from './components/KitchenConsole';

const INITIAL_MENU = [
  // 01. ROTI VARIETIES
  { id: "1", no: "101", name: "Roti", price: 15, veg: true, icon: "🫓", category: "Roti Varieties" },
  { id: "2", no: "102", name: "Butter Roti", price: 20, veg: true, icon: "🫓", category: "Roti Varieties" },
  { id: "3", no: "103", name: "Butter Naan", price: 50, veg: true, icon: "🫓", category: "Roti Varieties" },
  { id: "4", no: "104", name: "Garlic Roti", price: 30, veg: true, icon: "🫓", category: "Roti Varieties" },
  { id: "5", no: "105", name: "Plain Naan", price: 40, veg: true, icon: "🫓", category: "Roti Varieties" },
  { id: "6", no: "106", name: "Garlic Naan", price: 80, veg: true, icon: "🫓", category: "Roti Varieties" },
  { id: "7", no: "107", name: "Half Naan", price: 25, veg: true, icon: "🫓", category: "Roti Varieties" },

  // 02. CHICKEN GRAVY
  { id: "8", no: "201", name: "Chicken Masala", price: 150, veg: false, icon: "🍗", category: "Chicken Gravy" },
  { id: "9", no: "202", name: "Pepper Chicken", price: 180, veg: false, icon: "🍗", category: "Chicken Gravy" },
  { id: "10", no: "203", name: "Ginger Chicken", price: 170, veg: false, icon: "🍗", category: "Chicken Gravy" },
  { id: "11", no: "204", name: "Garlic Chicken", price: 190, veg: false, icon: "🍗", category: "Chicken Gravy" },
  { id: "12", no: "205", name: "Chettinad Chicken", price: 200, veg: false, icon: "🍗", category: "Chicken Gravy" },
  { id: "13", no: "206", name: "Mughlai Chicken", price: 230, veg: false, icon: "🍗", category: "Chicken Gravy" },
  { id: "14", no: "207", name: "Punjabi Chicken", price: 220, veg: false, icon: "🍗", category: "Chicken Gravy" },
  { id: "15", no: "208", name: "Chilli Chicken", price: 200, veg: false, icon: "🍗", category: "Chicken Gravy" },
  { id: "16", no: "209", name: "Butter Chicken", price: 210, veg: false, icon: "🍗", category: "Chicken Gravy" },
  { id: "17", no: "210", name: "Andhra Chicken", price: 230, veg: false, icon: "🍗", category: "Chicken Gravy" },

  // 03. EGG VARIETIES
  { id: "18", no: "301", name: "Egg Podimas", price: 50, veg: false, icon: "🍳", category: "Egg Varieties" },
  { id: "19", no: "302", name: "Egg Keema", price: 110, veg: false, icon: "🍳", category: "Egg Varieties" },

  // 04. GRAVY
  { id: "20", no: "401", name: "Mutton Masala", price: 250, veg: false, icon: "🍲", category: "Gravy" },
  { id: "21", no: "402", name: "Kadai Masala", price: 170, veg: false, icon: "🍲", category: "Gravy" },
  { id: "22", no: "403", name: "Prawn Masala", price: 250, veg: false, icon: "🍤", category: "Gravy" },
  { id: "23", no: "404", name: "Squid Masala", price: 250, veg: false, icon: "🦑", category: "Gravy" },
  { id: "24", no: "405", name: "Naatu Kozhi", price: 220, veg: false, icon: "🍗", category: "Gravy" },

  // 05. VEG VARIETIES
  { id: "25", no: "501", name: "Dal", price: 100, veg: true, icon: "🥣", category: "Veg Varieties" },
  { id: "26", no: "502", name: "Dal Tadka", price: 130, veg: true, icon: "🥣", category: "Veg Varieties" },
  { id: "27", no: "503", name: "Dal Makhani", price: 150, veg: true, icon: "🥣", category: "Veg Varieties" },
  { id: "28", no: "504", name: "Channa Masala", price: 100, veg: true, icon: "🥣", category: "Veg Varieties" },
  { id: "29", no: "505", name: "Paneer Butter Masala", price: 170, veg: true, icon: "🧀", category: "Veg Varieties" },
  { id: "30", no: "506", name: "Paneer Masala", price: 170, veg: true, icon: "🧀", category: "Veg Varieties" },
  { id: "31", no: "507", name: "Mushroom Masala", price: 160, veg: true, icon: "🍄", category: "Veg Varieties" },
  { id: "32", no: "508", name: "Gobi Masala", price: 150, veg: true, icon: "🥦", category: "Veg Varieties" },

  // 06. VEG RICE VARIETIES
  { id: "33", no: "601", name: "Channa Rice", price: 100, veg: true, icon: "🍚", category: "Veg Rice Varieties" },
  { id: "34", no: "602", name: "Jeera Rice", price: 100, veg: true, icon: "🍚", category: "Veg Rice Varieties" },
  { id: "35", no: "603", name: "Paneer Rice", price: 170, veg: true, icon: "🍚", category: "Veg Rice Varieties" },
  { id: "36", no: "604", name: "Mushroom Rice", price: 160, veg: true, icon: "🍚", category: "Veg Rice Varieties" },
  { id: "37", no: "605", name: "Special Thayir Sadham", price: 100, veg: true, icon: "🍚", category: "Veg Rice Varieties" },

  // 07. NON-VEG RICE VARIETIES
  { id: "38", no: "701", name: "Chicken Rice", price: 120, veg: false, icon: "🍛", category: "Non-Veg Rice Varieties" },
  { id: "39", no: "702", name: "Dhaba Chicken Rice", price: 130, veg: false, icon: "🍛", category: "Non-Veg Rice Varieties" },
  { id: "40", no: "703", name: "Kadai Rice", price: 170, veg: false, icon: "🍛", category: "Non-Veg Rice Varieties" },
  { id: "41", no: "704", name: "Mutton Rice", price: 250, veg: false, icon: "🍛", category: "Non-Veg Rice Varieties" },
  { id: "42", no: "705", name: "Prawn Rice", price: 250, veg: false, icon: "🍛", category: "Non-Veg Rice Varieties" },
  { id: "43", no: "706", name: "Squid Rice", price: 250, veg: false, icon: "🍛", category: "Non-Veg Rice Varieties" },
  { id: "44", no: "707", name: "Naatu Kozhi Rice", price: 220, veg: false, icon: "🍛", category: "Non-Veg Rice Varieties" },
  { id: "45", no: "708", name: "Egg Rice", price: 110, veg: false, icon: "🍳", category: "Non-Veg Rice Varieties" },

  // 08. NOODLES
  { id: "46", no: "801", name: "Chicken Noodles", price: 120, veg: false, icon: "🍜", category: "Noodles" },
  { id: "47", no: "802", name: "Egg Noodles", price: 110, veg: false, icon: "🍜", category: "Noodles" },
  { id: "48", no: "803", name: "Gobi Noodles", price: 150, veg: true, icon: "🍜", category: "Noodles" },
  { id: "49", no: "804", name: "Veg Noodles", price: 100, veg: true, icon: "🍜", category: "Noodles" },

  // 09. CHICKEN 65 VARIETIES
  { id: "50", no: "901", name: "Chicken 65", price: 160, veg: false, icon: "🍗", category: "Chicken 65 Varieties" },
  { id: "51", no: "902", name: "Chicken Lollipop", price: 180, veg: false, icon: "🍗", category: "Chicken 65 Varieties" },
  { id: "52", no: "903", name: "Tandoori Chicken", price: 110, veg: false, icon: "🍗", category: "Chicken 65 Varieties" },

  // 10. OTHER NON-VEG VARIETIES
  { id: "53", no: "1001", name: "Quail 65", price: 150, veg: false, icon: "🍗", category: "Other Non-Veg Varieties" },
  { id: "54", no: "1002", name: "Prawn 65", price: 250, veg: false, icon: "🍤", category: "Other Non-Veg Varieties" },

  // 11. VEG 65 VARIETIES
  { id: "55", no: "1101", name: "Paneer 65", price: 200, veg: true, icon: "🧀", category: "Veg 65 Varieties" },
  { id: "56", no: "1102", name: "Mushroom 65", price: 160, veg: true, icon: "🍄", category: "Veg 65 Varieties" },
  { id: "57", no: "1103", name: "Gobi 65", price: 150, veg: true, icon: "🥦", category: "Veg 65 Varieties" }
];

const INITIAL_SETTINGS = {
  name: "ABC Restaurant",
  tagline: "Delicious Taste, Affordable Price",
  phone: "9000000000",
  address: "123 Demo Street, Demo City",
  email: "contact@abcrestaurant.demo",
  gst: 5,
  packagingCharge: 15,
  deliveryFee: 30,
  freeDeliveryAbove: 299,
  deliveryEnabled: true,
  orderingMode: "SELF_ORDER" // 'SELF_ORDER' or 'MENU_ONLY'
};

const INITIAL_ORDERS = [
  {
    id: "ORD-DEL-402",
    tableNumber: "Delivery",
    tokenNumber: "DEL-84",
    orderType: "Delivery",
    items: [
      { id: "3", no: "103", name: "Butter Naan", price: 50, veg: true, icon: "🫓", category: "Roti Varieties", quantity: 3 },
      { id: "16", no: "209", name: "Butter Chicken", price: 210, veg: false, icon: "🍗", category: "Chicken Gravy", quantity: 1 },
      { id: "34", no: "602", name: "Jeera Rice", price: 100, veg: true, icon: "🍚", category: "Veg Rice Varieties", quantity: 1 }
    ],
    subtotal: 460,
    total: 460,
    packagingCharge: 15,
    deliveryFee: 0,
    discountAmount: 50,
    discountCode: "WELCOME50",
    netTotal: 446,
    customerMobile: "9000000000",
    customerName: "Demo Customer",
    deliveryAddress: {
      houseNo: "123 Demo Street",
      streetArea: "Food Park Main Road",
      landmark: "Near Central Plaza",
      pincode: "600001",
      addressType: "Home"
    },
    deliveryPartner: {
      name: "Demo Rider 1",
      phone: "9000000001",
      vehicle: "Bike (XX-00-AB-1234)",
      rating: 4.9
    },
    deliveryInstructions: "Leave at door, avoid calling",
    deliveryStatus: "Dispatched",
    paymentMethod: "UPI",
    paymentStatus: "Paid Online (UPI)",
    status: "Confirmed",
    timestamp: "2026-08-17T13:45:00.000Z"
  },
  {
    id: "ORD-307",
    tableNumber: "5",
    tokenNumber: "",
    items: [
      { id: "3", no: "103", name: "Butter Naan", price: 50, veg: true, icon: "🫓", category: "Roti Varieties", quantity: 2 },
      { id: "8", no: "201", name: "Chicken Masala", price: 150, veg: false, icon: "🍗", category: "Chicken Gravy", quantity: 1 }
    ],
    total: 250,
    subtotal: 250,
    packagingCharge: 0,
    discountAmount: 25,
    discountCode: "WELCOME10",
    netTotal: 236,
    customerMobile: "9000000000",
    customerName: "Demo Customer",
    orderType: "Dine-in",
    waiterName: "Demo Waiter",
    paymentMethod: "UPI",
    notes: "Medium spicy",
    status: "Ready",
    takeawayStatus: "Ready",
    timestamp: "2026-08-17T13:12:24.952Z"
  }
];

const App = () => {
  const [userRole, setUserRole] = useState(null); // 'admin', 'waiter', 'customer'
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // LocalStorage states
  const MENU_VERSION = "2026_11_v3_57_items";
  const [menu, setMenuState] = useState(() => {
    const savedVersion = localStorage.getItem("vrs_menu_version");
    const saved = localStorage.getItem("vrs_menu");
    if (saved && savedVersion === MENU_VERSION) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {}
    }
    localStorage.setItem("vrs_menu", JSON.stringify(INITIAL_MENU));
    localStorage.setItem("vrs_menu_version", MENU_VERSION);
    return INITIAL_MENU;
  });

  const [orders, setOrdersState] = useState(() => {
    const saved = localStorage.getItem("vrs_orders");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    localStorage.setItem("vrs_orders", JSON.stringify(INITIAL_ORDERS));
    return INITIAL_ORDERS;
  });

  const [settings, setSettingsState] = useState(() => {
    const saved = localStorage.getItem("vrs_settings");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (!parsed.name || parsed.name === "VRS Garden Dhaba") {
          const migrated = { ...INITIAL_SETTINGS, ...parsed, name: "ABC Restaurant", phone: parsed.phone && parsed.phone !== "9876543210" ? parsed.phone : INITIAL_SETTINGS.phone, address: parsed.address || INITIAL_SETTINGS.address, email: parsed.email || INITIAL_SETTINGS.email };
          localStorage.setItem("vrs_settings", JSON.stringify(migrated));
          return migrated;
        }
        return parsed;
      } catch (e) {}
    }
    localStorage.setItem("vrs_settings", JSON.stringify(INITIAL_SETTINGS));
    return INITIAL_SETTINGS;
  });

  const [customers, setCustomersState] = useState(() => {
    const saved = localStorage.getItem("vrs_customers");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    const init = [
      { id: "1", name: "Demo Customer", mobile: "9000000000", email: "customer@abcrestaurant.demo", totalSpend: 2450, totalVisits: 6, lastVisit: "2026-08-17T12:00:00.000Z", tier: "Silver", tags: ["VIP", "Regular"] }
    ];
    localStorage.setItem("vrs_customers", JSON.stringify(init));
    return init;
  });

  const [offers, setOffersState] = useState(() => {
    const saved = localStorage.getItem("vrs_offers");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    localStorage.setItem("vrs_offers", JSON.stringify(INITIAL_OFFERS));
    return INITIAL_OFFERS;
  });

  const [expenses, setExpensesState] = useState(() => {
    const saved = localStorage.getItem("vrs_expenses");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    localStorage.setItem("vrs_expenses", JSON.stringify(INITIAL_EXPENSES));
    return INITIAL_EXPENSES;
  });

  // Table Service Assistance Calls State
  const [tableRequests, setTableRequestsState] = useState(() => {
    const saved = localStorage.getItem("vrs_table_requests");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [];
  });

  // POS / Order sheet states
  const [cart, setCart] = useState({});
  const [tableNumber, setTableNumber] = useState("");
  const [customerMobile, setCustomerMobile] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [orderType, setOrderType] = useState("Dine-in"); // 'Dine-in' or 'Takeaway'
  const [packagingCharge, setPackagingCharge] = useState(15);
  const [estimatedPickupTime, setEstimatedPickupTime] = useState("15 mins");
  const [paymentMethod, setPaymentMethod] = useState("Cash"); // 'Cash', 'UPI', 'Card'
  const [appliedOffer, setAppliedOffer] = useState(null);
  const [couponCodeInput, setCouponCodeInput] = useState("");

  const [activeCategory, setActiveCategory] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);
  const [specialNotes, setSpecialNotes] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [waiterTab, setWaiterTab] = useState("Menu");
  const [editingOrderId, setEditingOrderId] = useState(null);
  const [assistanceSentAlert, setAssistanceSentAlert] = useState(null);
  const [showTablePickerModal, setShowTablePickerModal] = useState(false);
  const [pendingAssistanceType, setPendingAssistanceType] = useState(null);
  const [customTableInput, setCustomTableInput] = useState("");
  const [adminTargetTab, setAdminTargetTab] = useState(null);

  // Sync setters
  const setMenu = (val) => {
    setMenuState(prev => {
      const v = typeof val === 'function' ? val(prev) : val;
      localStorage.setItem("vrs_menu", JSON.stringify(v));
      localStorage.setItem("vrs_menu_version", MENU_VERSION);
      return v;
    });
  };

  const setOrders = (val) => {
    setOrdersState(prev => {
      const v = typeof val === 'function' ? val(prev) : val;
      localStorage.setItem("vrs_orders", JSON.stringify(v));
      return v;
    });
  };

  const setSettings = (val) => {
    setSettingsState(prev => {
      const v = typeof val === 'function' ? val(prev) : val;
      localStorage.setItem("vrs_settings", JSON.stringify(v));
      return v;
    });
  };

  const setCustomers = (val) => {
    setCustomersState(prev => {
      const v = typeof val === 'function' ? val(prev) : val;
      localStorage.setItem("vrs_customers", JSON.stringify(v));
      return v;
    });
  };

  const setOffers = (val) => {
    setOffersState(prev => {
      const v = typeof val === 'function' ? val(prev) : val;
      localStorage.setItem("vrs_offers", JSON.stringify(v));
      return v;
    });
  };

  const setExpenses = (val) => {
    setExpensesState(prev => {
      const v = typeof val === 'function' ? val(prev) : val;
      localStorage.setItem("vrs_expenses", JSON.stringify(v));
      return v;
    });
  };

  const setTableRequests = (val) => {
    setTableRequestsState(prev => {
      const v = typeof val === 'function' ? val(prev) : val;
      localStorage.setItem("vrs_table_requests", JSON.stringify(v));
      return v;
    });
  };

  // Real-time cross-tab & storage synchronization for orders and menu prices
  useEffect(() => {
    const syncStateFromStorage = () => {
      try {
        const savedOrders = localStorage.getItem("vrs_orders");
        if (savedOrders) {
          setOrdersState(prev => {
            if (JSON.stringify(prev) !== savedOrders) {
              try {
                return JSON.parse(savedOrders);
              } catch (e) {
                return prev;
              }
            }
            return prev;
          });
        }
        const savedMenu = localStorage.getItem("vrs_menu");
        if (savedMenu) {
          setMenuState(prev => {
            if (JSON.stringify(prev) !== savedMenu) {
              try {
                const parsed = JSON.parse(savedMenu);
                if (Array.isArray(parsed) && parsed.length > 0) {
                  return parsed;
                }
              } catch (e) {}
            }
            return prev;
          });
        }
        const savedRequests = localStorage.getItem("vrs_table_requests");
        if (savedRequests) {
          setTableRequestsState(prev => {
            if (JSON.stringify(prev) !== savedRequests) {
              try {
                const parsed = JSON.parse(savedRequests);
                if (Array.isArray(parsed)) return parsed;
              } catch (e) {}
            }
            return prev;
          });
        }
      } catch (e) {}
    };

    const handleStorageChange = (e) => {
      if (!e.key || e.key === "vrs_orders" || e.key === "vrs_menu" || e.key === "vrs_table_requests") {
        syncStateFromStorage();
      }
    };

    window.addEventListener("storage", handleStorageChange);
    const pollInterval = setInterval(syncStateFromStorage, 1000);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(pollInterval);
    };
  }, []);

  const isOrderBilledOrClosed = (o) => {
    if (!o) return false;
    const s = String(o.status || '').toLowerCase().trim();
    const ps = String(o.paymentStatus || '').toLowerCase().trim();
    const ts = String(o.takeawayStatus || '').toLowerCase().trim();
    if (s === 'billed' || s === 'paid' || s === 'closed' || s === 'completed' || s === 'settled' || s === 'cancelled') return true;
    if (o.isBilled || o.isClosed || o.billedAt) return true;
    if (ps === 'paid' && s !== 'pending' && s !== 'kitchen' && s !== 'preparing' && s !== 'confirmed') return true;
    if (ts === 'billing' || ts === 'completed' || ts === 'billed') return true;
    return false;
  };

  const activeWaiterOrders = useMemo(() => {
    return orders.filter(o => !isOrderBilledOrClosed(o));
  }, [orders]);

  const customerTableOrders = useMemo(() => {
    const cleanTbl = String(tableNumber || '').replace(/^[T\s\-]+/, '').trim();
    return activeWaiterOrders.filter(o =>
      String(o.tableNumber || '').replace(/^[T\s\-]+/, '').trim() === cleanTbl
    );
  }, [activeWaiterOrders, tableNumber]);

  const pendingCallsCount = useMemo(() => {
    return tableRequests.filter(r => r.status !== 'Resolved').length;
  }, [tableRequests]);

  const busyTablesCount = useMemo(() => {
    const busy = new Set();
    orders.forEach(o => {
      if (o.tableNumber && o.status !== 'Billed' && o.status !== 'Cancelled') {
        const clean = String(o.tableNumber).replace(/^[T\s\-]+/, '').trim();
        if (clean) busy.add(clean);
      }
    });
    return busy.size;
  }, [orders]);

  const categories = useMemo(() => {
    const cats = [...new Set(menu.map(item => item.category))];
    return cats.map(c => ({ name: c, icon: "🍽️" }));
  }, [menu]);

  const [customerViewMode, setCustomerViewMode] = useState(() => {
    return localStorage.getItem("vrs_customer_mode") || "DELIVERY";
  });

  const handlePlaceDeliveryOrder = (newDeliveryOrder) => {
    setOrders(prev => [newDeliveryOrder, ...prev]);

    // Update Customer CRM
    if (newDeliveryOrder.customerMobile && newDeliveryOrder.customerMobile.length === 10) {
      const mob = newDeliveryOrder.customerMobile;
      const spend = newDeliveryOrder.netTotal || newDeliveryOrder.total || 0;
      const existingCust = customers.find(c => c.mobile === mob);
      if (existingCust) {
        const updatedCust = {
          ...existingCust,
          name: newDeliveryOrder.customerName || existingCust.name,
          totalSpend: existingCust.totalSpend + spend,
          totalVisits: existingCust.totalVisits + 1,
          lastVisit: new Date().toISOString()
        };
        setCustomers(prev => prev.map(c => c.mobile === mob ? updatedCust : c));
      } else {
        const newCust = {
          id: Date.now().toString(),
          name: newDeliveryOrder.customerName || "Customer",
          mobile: mob,
          totalSpend: spend,
          totalVisits: 1,
          lastVisit: new Date().toISOString(),
          tier: "Bronze",
          tags: ["Online Delivery Customer"]
        };
        setCustomers(prev => [newCust, ...prev]);
      }
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tableParam = params.get("table");
    const modeParam = params.get("mode");
    const deliveryParam = params.get("delivery");
    const roleParam = params.get("role");

    if (tableParam) {
      setIsLoggedIn(true);
      setUserRole("customer");
      setTableNumber(tableParam);
      localStorage.setItem("vrs_customer_table", tableParam);
      setCustomerViewMode("DINE_IN");
      localStorage.setItem("vrs_customer_mode", "DINE_IN");
    } else if (modeParam === "delivery" || deliveryParam === "true") {
      setIsLoggedIn(true);
      setUserRole("customer");
      setCustomerViewMode("DELIVERY");
      localStorage.setItem("vrs_customer_mode", "DELIVERY");
    } else if (roleParam === "kitchen" || roleParam === "waiter" || roleParam === "admin") {
      setIsLoggedIn(true);
      setUserRole(roleParam);
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userRole", roleParam);
    } else {
      const savedLogin = localStorage.getItem("isLoggedIn") === "true";
      const savedRole = localStorage.getItem("userRole");
      if (savedLogin && savedRole) {
        setIsLoggedIn(true);
        setUserRole(savedRole);
        if (savedRole === "customer") {
          const savedTable = localStorage.getItem("vrs_customer_table");
          if (savedTable) setTableNumber(savedTable);
        }
      }
    }
  }, []);

  useEffect(() => {
    if (categories.length > 0 && !activeCategory) {
      setActiveCategory(categories[0].name);
    }
  }, [categories]);

  // Auto look up customer name when mobile is entered
  useEffect(() => {
    if (customerMobile && customerMobile.length === 10) {
      const found = customers.find(c => c.mobile === customerMobile);
      if (found && found.name) {
        setCustomerName(found.name);
      }
    }
  }, [customerMobile, customers]);

  const triggerTableAssistance = (type, overrideTable) => {
    const rawTbl = overrideTable !== undefined ? overrideTable : tableNumber;
    const cleanTbl = String(rawTbl || '').replace(/^[T\s\-]+/i, '').trim();
    if (!cleanTbl) {
      setPendingAssistanceType(type);
      setCustomTableInput("");
      setShowTablePickerModal(true);
      return;
    }
    const newReq = {
      id: "REQ-" + Date.now(),
      tableNumber: cleanTbl,
      type, // 'CALL_WAITER' or 'REQUEST_BILL'
      timestamp: new Date().toISOString(),
      status: 'Pending'
    };
    setTableRequests(prev => [newReq, ...prev]);
    setAssistanceSentAlert(
      type === 'CALL_WAITER'
        ? `🔔 Waiter called for Table ${cleanTbl}! Coming right up.`
        : `🧾 Bill request sent for Table ${cleanTbl}!`
    );
    setTimeout(() => setAssistanceSentAlert(null), 3500);
  };

  const confirmCustomerTable = (chosenTable) => {
    const clean = String(chosenTable || '').replace(/^[T\s\-]+/i, '').trim();
    if (!clean) return;
    setTableNumber(clean);
    localStorage.setItem("vrs_customer_table", clean);
    setShowTablePickerModal(false);
    setCustomTableInput("");
    if (pendingAssistanceType) {
      const actionType = pendingAssistanceType;
      setPendingAssistanceType(null);
      triggerTableAssistance(actionType, clean);
    }
  };

  const filteredMenu = useMemo(() => {
    const base = (searchQuery || activeCategory === 'ALL')
      ? menu
      : menu.filter(i => i.category === activeCategory);
    if (!searchQuery) return base;
    return menu.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      String(item.no).includes(searchQuery)
    );
  }, [activeCategory, searchQuery, menu]);

  const cartSubtotal = useMemo(() => {
    return Object.entries(cart).reduce((total, [id, qty]) => {
      const item = menu.find(i => String(i.id) === String(id));
      return total + (item ? item.price * qty : 0);
    }, 0);
  }, [cart, menu]);

  const activePackagingCharge = orderType === 'Takeaway' ? packagingCharge : 0;

  const discountAmount = useMemo(() => {
    if (!appliedOffer) return 0;
    if (cartSubtotal < (appliedOffer.minBillAmount || 0)) return 0;

    if (appliedOffer.discountType === 'percentage' || appliedOffer.discountType === 'happy_hours') {
      return Math.round((cartSubtotal * appliedOffer.discountValue) / 100);
    }
    return Math.min(cartSubtotal, appliedOffer.discountValue);
  }, [appliedOffer, cartSubtotal]);

  const taxableAmount = Math.max(0, cartSubtotal - discountAmount + activePackagingCharge);
  const gstAmount = Math.round((taxableAmount * settings.gst) / 100);
  const cartNetTotal = taxableAmount + gstAmount;
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const applyCouponCode = () => {
    if (!couponCodeInput) return;
    const found = offers.find(o => o.code.toUpperCase() === couponCodeInput.trim().toUpperCase() && o.isActive);
    if (found) {
      if (cartSubtotal < (found.minBillAmount || 0)) {
        alert(`This offer requires a minimum bill of ₹${found.minBillAmount}`);
        return;
      }
      setAppliedOffer(found);
      alert(`🎉 Coupon "${found.code}" Applied Successfully!`);
    } else {
      alert("Invalid or expired coupon code!");
    }
  };

  const placeOrder = () => {
    if (orderType === 'Dine-in' && !tableNumber) { 
      alert("Please enter table number for Dine-in orders!"); 
      return; 
    }

    const itemsArray = Object.entries(cart)
      .map(([id, qty]) => {
        const item = menu.find(i => String(i.id) === String(id));
        return item ? { ...item, quantity: qty } : null;
      })
      .filter(item => item !== null);

    if (itemsArray.length === 0) return;

    let updatedOrders = [...orders];
    let createdOrUpdatedOrder = null;

    const takeawayOrdersCount = orders.filter(o => o.orderType === 'Takeaway' || o.tokenNumber).length;
    const newTokenNumber = orderType === 'Takeaway' ? `TK-${String(takeawayOrdersCount + 1).padStart(2, '0')}` : '';

    const cleanInputTable = String(tableNumber || '').replace(/^-+/, '').trim();
    const newOrderId = editingOrderId || ("ORD-" + Math.floor(100 + Math.random() * 900));

    const newOrderObj = {
      id: newOrderId,
      tableNumber: orderType === 'Takeaway' ? 'Takeaway' : (cleanInputTable || tableNumber.toString()),
      tokenNumber: newTokenNumber,
      items: itemsArray,
      subtotal: cartSubtotal,
      total: cartSubtotal,
      packagingCharge: activePackagingCharge,
      discountAmount,
      discountCode: appliedOffer ? appliedOffer.code : "",
      netTotal: cartNetTotal,
      customerMobile,
      customerName: customerName || "Guest Customer",
      orderType,
      estimatedPickupTime: orderType === 'Takeaway' ? estimatedPickupTime : '',
      takeawayStatus: orderType === 'Takeaway' ? 'Order' : '',
      waiterName: userRole === 'waiter' ? 'Staff' : 'Counter Admin',
      paymentMethod,
      notes: specialNotes,
      status: 'Confirmed',
      timestamp: new Date().toISOString()
    };

    if (editingOrderId) {
      updatedOrders = updatedOrders.map(o => o.id === editingOrderId ? newOrderObj : o);
      createdOrUpdatedOrder = newOrderObj;
      setEditingOrderId(null);
    } else {
      const activeOrderIndex = updatedOrders.findIndex(o => {
        const cleanTbl = String(o.tableNumber || '').replace(/^-+/, '').trim();
        return cleanTbl === cleanInputTable && !isOrderBilledOrClosed(o) && orderType === 'Dine-in';
      });

      if (activeOrderIndex !== -1) {
        const activeOrder = updatedOrders[activeOrderIndex];
        const mergedItems = [...activeOrder.items];
        itemsArray.forEach(newItem => {
          const existing = mergedItems.find(i => String(i.id) === String(newItem.id));
          if (existing) {
            existing.quantity += newItem.quantity;
          } else {
            mergedItems.push(newItem);
          }
        });

        const mergedSubtotal = mergedItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        const mergedNetTotal = mergedSubtotal - discountAmount + Math.round(((mergedSubtotal - discountAmount) * settings.gst)/100);

        createdOrUpdatedOrder = {
          ...activeOrder,
          items: mergedItems,
          subtotal: mergedSubtotal,
          total: mergedSubtotal,
          discountAmount,
          discountCode: appliedOffer ? appliedOffer.code : activeOrder.discountCode,
          netTotal: mergedNetTotal,
          customerMobile: customerMobile || activeOrder.customerMobile,
          customerName: customerName || activeOrder.customerName,
          notes: activeOrder.notes ? activeOrder.notes + (specialNotes ? " | " + specialNotes : "") : specialNotes,
          status: 'Confirmed',
          timestamp: new Date().toISOString()
        };

        updatedOrders[activeOrderIndex] = createdOrUpdatedOrder;
      } else {
        createdOrUpdatedOrder = newOrderObj;
        updatedOrders = [createdOrUpdatedOrder, ...updatedOrders];
      }
    }

    if (customerMobile && customerMobile.length === 10) {
      const existingCust = customers.find(c => c.mobile === customerMobile);
      if (existingCust) {
        const updatedCust = {
          ...existingCust,
          name: customerName || existingCust.name,
          totalSpend: existingCust.totalSpend + cartNetTotal,
          totalVisits: existingCust.totalVisits + 1,
          lastVisit: new Date().toISOString()
        };
        setCustomers(prev => prev.map(c => c.mobile === customerMobile ? updatedCust : c));
      } else {
        const newCust = {
          id: Date.now().toString(),
          name: customerName || "Guest",
          mobile: customerMobile,
          totalSpend: cartNetTotal,
          totalVisits: 1,
          lastVisit: new Date().toISOString(),
          tier: "Bronze",
          tags: ["New Customer"]
        };
        setCustomers(prev => [newCust, ...prev]);
      }
    }

    setOrders(updatedOrders);
    setLastOrder(createdOrUpdatedOrder);
    setCart({});
    setShowCart(false);
    setSpecialNotes("");
    setAppliedOffer(null);
    setEditingOrderId(null);

    // Persist to backend server API
    try {
      fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(createdOrUpdatedOrder)
      }).catch(() => {});
    } catch (e) {}

    // Order is saved to localStorage ('vrs_orders') and backend '/api/orders',
    // which syncs directly to the Admin Side Order Page without switching away from Waiter/Customer view.
    if (userRole === 'admin') {
      setAdminTargetTab({
        tab: 'order',
        subTab: 'all-orders',
        newOrderId: createdOrUpdatedOrder.id,
        timestamp: Date.now()
      });
    }
  };

  // Kitchen KOT status progression synced across Kitchen, Waiter, Admin, Customer & Backend
  const handleKitchenUpdateStatus = (orderId, nextStatus) => {
    const isPrep = nextStatus === 'Preparing';
    const isReady = nextStatus === 'Ready';
    let payloadTakeaway = undefined;
    let payloadDelivery = undefined;

    setOrders(prev => prev.map(o => {
      if (o.id !== orderId) return o;
      const takeawayStatus = isPrep ? 'Kitchen' : (isReady ? 'Ready' : o.takeawayStatus);
      const currentDel = String(o.deliveryStatus || '').toLowerCase();
      const shouldSetKitchenDel = o.orderType === 'Delivery' && isPrep && currentDel !== 'dispatched' && currentDel !== 'outfordelivery' && currentDel !== 'delivered';
      const deliveryStatus = shouldSetKitchenDel ? 'Kitchen' : o.deliveryStatus;
      payloadTakeaway = takeawayStatus;
      payloadDelivery = deliveryStatus;
      return {
        ...o,
        status: nextStatus,
        ...(takeawayStatus ? { takeawayStatus } : {}),
        ...(deliveryStatus ? { deliveryStatus } : {})
      };
    }));

    try {
      fetch(`/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: nextStatus,
          ...(payloadTakeaway ? { takeawayStatus: payloadTakeaway } : {}),
          ...(payloadDelivery ? { deliveryStatus: payloadDelivery } : {})
        })
      }).catch(() => {});
    } catch (e) {}
  };

  if (!isLoggedIn) {
    return <UnifiedLogin onLogin={(role, initialCustomerMode) => { 
      setIsLoggedIn(true); 
      setUserRole(role); 
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userRole", role);
      if (role === 'customer' && initialCustomerMode) {
        setCustomerViewMode(initialCustomerMode);
        localStorage.setItem("vrs_customer_mode", initialCustomerMode);
      }
    }} settings={settings} />;
  }

  if (userRole === 'kitchen') {
    return (
      <KitchenConsole
        orders={orders}
        settings={settings}
        onUpdateOrderStatus={handleKitchenUpdateStatus}
        onLogout={() => {
          setIsLoggedIn(false);
          setUserRole(null);
          localStorage.removeItem("isLoggedIn");
          localStorage.removeItem("userRole");
        }}
      />
    );
  }

  if (userRole === 'admin') {
    return (
      <div className="app-container">
        <AdminConsole 
          orders={orders} setOrders={setOrders} 
          onLogout={() => { 
            setIsLoggedIn(false); 
            setUserRole(null); 
            localStorage.removeItem("isLoggedIn");
            localStorage.removeItem("userRole");
          }} 
          onSwitchRole={(role) => {
            setUserRole(role);
            localStorage.setItem("userRole", role);
          }}
          menu={menu} setMenu={setMenu}
          settings={settings} setSettings={setSettings}
          customers={customers} setCustomers={setCustomers}
          offers={offers} setOffers={setOffers}
          expenses={expenses} setExpenses={setExpenses}
          tableRequests={tableRequests} setTableRequests={setTableRequests}
          adminTargetTab={adminTargetTab}
          onSelectTableForOrder={(tblNo, ord) => {
            setTableNumber(tblNo);
            setOrderType("Dine-in");
            if (ord) {
              const newCart = {};
              ord.items.forEach(i => newCart[i.id] = i.quantity);
              setCart(newCart);
              setEditingOrderId(ord.id);
              setCustomerMobile(ord.customerMobile || "");
              setCustomerName(ord.customerName || "");
            }
            setShowCart(true);
          }}
        />
      </div>
    );
  }

  const isCustomer = userRole === 'customer';
  const isMenuOnlyMode = settings.orderingMode === 'MENU_ONLY' && isCustomer;

  if (isCustomer && customerViewMode === 'DELIVERY') {
    return (
      <OnlineDeliveryPortal
        menu={menu}
        orders={orders}
        settings={settings}
        offers={offers}
        customers={customers}
        onPlaceDeliveryOrder={handlePlaceDeliveryOrder}
        onSwitchToDineIn={() => {
          setCustomerViewMode('DINE_IN');
          localStorage.setItem('vrs_customer_mode', 'DINE_IN');
        }}
        onLogout={() => {
          setIsLoggedIn(false);
          setUserRole(null);
          localStorage.removeItem("isLoggedIn");
          localStorage.removeItem("userRole");
        }}
      />
    );
  }

  return (
    <div className="app-container">
      {/* Desktop Top Navigation Strip (>=1024px replaces mobile bottom bar) */}
      <header className="desktop-nav-strip">
        <div className="dns-inner">
          <div className="dns-brand">
            <ChefHat color="#E8621A" size={20} />
            <strong>{settings.name}</strong>
            <span className="dns-role-badge">{isCustomer ? 'Dine-In' : 'Waiter'}</span>
          </div>
          <nav className="dns-tabs">
            {!isCustomer ? (
              <>
                <button type="button" className={waiterTab === 'Menu' ? 'active' : ''} onClick={() => setWaiterTab('Menu')}>
                  <UtensilsCrossed size={15} /> Menu
                </button>
                <button type="button" className={waiterTab === 'Tables' ? 'active' : ''} onClick={() => setWaiterTab('Tables')}>
                  <Table size={15} /> Tables {busyTablesCount > 0 && <span className="dns-badge">{busyTablesCount}</span>}
                </button>
                <button type="button" className={waiterTab === 'Orders' ? 'active' : ''} onClick={() => setWaiterTab('Orders')}>
                  <Clock size={15} /> Last Orders {activeWaiterOrders.length > 0 && <span className="dns-badge">{activeWaiterOrders.length}</span>}
                </button>
                <button type="button" className={waiterTab === 'Calls' ? 'active' : ''} onClick={() => setWaiterTab('Calls')}>
                  <Bell size={15} /> Calls {pendingCallsCount > 0 && <span className="dns-badge alert">{pendingCallsCount}</span>}
                </button>
              </>
            ) : (
              <>
                <button type="button" className={waiterTab === 'Menu' ? 'active' : ''} onClick={() => setWaiterTab('Menu')}>
                  <UtensilsCrossed size={15} /> Menu
                </button>
                <button type="button" className={waiterTab === 'Orders' ? 'active' : ''} onClick={() => setWaiterTab('Orders')}>
                  <Clock size={15} /> My Order {customerTableOrders.length > 0 && <span className="dns-badge">{customerTableOrders.length}</span>}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCustomerViewMode('DELIVERY');
                    localStorage.setItem('vrs_customer_mode', 'DELIVERY');
                  }}
                >
                  <Bike size={15} /> Online Delivery
                </button>
              </>
            )}
          </nav>
          <button
            type="button"
            className="dns-logout-btn"
            onClick={() => {
              setIsLoggedIn(false);
              setUserRole(null);
              localStorage.removeItem("isLoggedIn");
              localStorage.removeItem("userRole");
            }}
          >
            <LogOut size={15} /> {isCustomer ? 'Exit' : 'Logout'}
          </button>
        </div>
      </header>

      {/* Customer Hero Header vs Compact Waiter Top Bar */}
      {isCustomer ? (
        waiterTab === "Menu" && (
          <div className="hero" style={{ backgroundImage: `linear-gradient(to bottom, rgba(26, 18, 8, 0.4), #1A1208), url(${heroBg})` }}>
            <div className="hero-content">
              <div className="hero-top">
                <ChefHat color="#E8621A" size={20} />
                <span>Demo Kitchen</span>
              </div>
              <h1>{settings.name}</h1>
              <p>{settings.tagline}</p>
            </div>
          </div>
        )
      ) : (
        <div className="waiter-top-bar">
          <div className="wtb-brand">
            <ChefHat color="#E8621A" size={18} />
            <strong>{settings.name}</strong>
          </div>
          <div className="wtb-right">
            <span className="wtb-role-pill">Waiter</span>
            <button
              type="button"
              className="waiter-logout-btn"
              title="Logout"
              onClick={() => {
                setIsLoggedIn(false);
                setUserRole(null);
                localStorage.removeItem("isLoggedIn");
                localStorage.removeItem("userRole");
              }}
            >
              <LogOut size={15} />
            </button>
          </div>
        </div>
      )}

      {/* Menu Only Mode Notice Banner */}
      {isMenuOnlyMode && (
        <div className="menu-only-banner">
          📢 <strong>Menu Browsing Mode Active</strong>: Self-ordering is currently turned off. Please inform our waiter to place your order!
        </div>
      )}

      {/* Assistance Alert Banner */}
      {assistanceSentAlert && (
        <div className="assistance-alert-banner">
          {assistanceSentAlert}
        </div>
      )}

      {/* Floating Header (Single-line Table + Search + Category — Menu view only) */}
      {(waiterTab === "Menu") && (
        <div className="sticky-header">
          <div className="header-actions">
            {!isCustomer ? (
              <div className="table-selector" title="Table Number">
                <Table size={15} color="#64748B" />
                <input type="number" placeholder="T#" value={tableNumber} onChange={e => setTableNumber(e.target.value)} />
              </div>
            ) : (
              <button
                type="button"
                className="customer-table-pill"
                title="Tap to select or change table number"
                onClick={() => {
                  setPendingAssistanceType(null);
                  setCustomTableInput(String(tableNumber || '').replace(/^[T\s\-]+/i, '').trim());
                  setShowTablePickerModal(true);
                }}
              >
                {String(tableNumber || '').replace(/^[T\s\-]+/i, '').trim()
                  ? `T-${String(tableNumber).replace(/^[T\s\-]+/i, '').trim()}`
                  : 'Table ?'}
              </button>
            )}
            <div className="search-pill">
              <Search size={15} color="#94A3B8" />
              <input placeholder="Search dish..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
            </div>
            {!searchQuery && (
              <select
                className="category-select"
                value={activeCategory}
                onChange={e => setActiveCategory(e.target.value)}
                aria-label="Filter category"
              >
                <option value="ALL">All ({menu.length})</option>
                {categories.map(cat => (
                  <option key={cat.name} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            )}
          </div>
          
          {/* Customer Assistance Action Buttons */}
          {isCustomer && (
            <div className="customer-assistance-bar">
              <button className="btn-call-waiter" onClick={() => triggerTableAssistance('CALL_WAITER')}>
                <Bell size={14} /> Call Waiter
              </button>
              <button className="btn-req-bill" onClick={() => triggerTableAssistance('REQUEST_BILL')}>
                <FileText size={14} /> Request Bill
              </button>
            </div>
          )}
        </div>
      )}

      {/* Menu / Tables / Orders / Calls */}
      {waiterTab === "Menu" ? (
        <div className="menu-section">
          <div className="section-header">
            <h2>{searchQuery ? 'Search Results' : (activeCategory === 'ALL' ? 'All Dishes' : activeCategory)}</h2>
            <span className="section-count-pill">{filteredMenu.length}</span>
          </div>
          
          <div className="menu-list">
            {filteredMenu.map(item => (
              <MenuCard 
                key={item.id} item={item} isWaiter={true} 
                qty={cart[item.id] || 0}
                onAdd={() => {
                  if (isMenuOnlyMode) {
                    alert("Menu Browsing Mode: Self-ordering is disabled. Please inform staff to order!");
                    return;
                  }
                  setCart({...cart, [item.id]: (cart[item.id] || 0) + 1});
                }}
                onRemove={() => {
                  const newCart = {...cart};
                  if (newCart[item.id] > 1) newCart[item.id]--;
                  else delete newCart[item.id];
                  setCart(newCart);
                }}
              />
            ))}
          </div>
        </div>
      ) : waiterTab === "Tables" ? (
        <div className="waiter-subview-pad">
          <LiveTableOverview
            orders={orders}
            onSelectTable={(tblNo, ord) => {
              setTableNumber(tblNo);
              setOrderType("Dine-in");
              if (ord) {
                const newCart = {};
                ord.items.forEach(i => newCart[i.id] = i.quantity);
                setCart(newCart);
                setEditingOrderId(ord.id);
                setCustomerMobile(ord.customerMobile || "");
                setCustomerName(ord.customerName || "");
                setWaiterTab("Menu");
                setShowCart(true);
              } else {
                setEditingOrderId(null);
                setWaiterTab("Menu");
              }
            }}
            onTransferTable={(fromTable, toTable) => {
              setOrders(prev => prev.map(o => {
                if (o.tableNumber && o.status !== 'Billed' && o.status !== 'Cancelled') {
                  const clean = String(o.tableNumber).replace(/^[T\s\-]+/, '').trim();
                  if (clean === String(fromTable)) {
                    return { ...o, tableNumber: String(toTable) };
                  }
                }
                return o;
              }));
            }}
            onPrintBill={(ord) => {
              const tbl = String(ord.tableNumber || '').replace(/^[T\s\-]+/, '').trim() || '1';
              const newReq = {
                id: "REQ-" + Date.now(),
                tableNumber: tbl,
                type: 'REQUEST_BILL',
                timestamp: new Date().toISOString(),
                status: 'Pending'
              };
              setTableRequests([newReq, ...tableRequests]);
              alert(`🧾 Bill request for Table ${tbl} sent to Admin counter!`);
            }}
          />
        </div>
      ) : waiterTab === "Calls" ? (
        <div className="waiter-subview-pad">
          <CustomerAssistance
            requests={tableRequests}
            onResolveRequest={(reqId) => {
              setTableRequests(tableRequests.map(r => r.id === reqId ? { ...r, status: 'Resolved', resolvedAt: new Date().toISOString() } : r));
            }}
            onClearAll={() => setTableRequests(tableRequests.filter(r => r.status !== 'Resolved'))}
          />
        </div>
      ) : (
        <div className="active-orders-section" style={{padding: '16px 14px 140px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px'}}>
            <h2 style={{fontFamily: 'inherit', fontSize: '1.15rem', fontWeight: '800', color: '#0F172A', margin: 0}}>
              {isCustomer ? `My Order (Table ${tableNumber})` : 'Active Orders'}
            </h2>
            <span style={{
              fontSize: '0.75rem',
              fontWeight: '700',
              background: '#FFF7ED',
              color: '#EA580C',
              padding: '4px 10px',
              borderRadius: '999px',
              border: '1px solid #FFEDD5'
            }}>
              {(isCustomer ? customerTableOrders : activeWaiterOrders).length} {(isCustomer ? customerTableOrders : activeWaiterOrders).length === 1 ? (isCustomer ? 'Order' : 'Table') : (isCustomer ? 'Orders' : 'Tables')}
            </span>
          </div>

          <div className="order-list">
            {(isCustomer ? customerTableOrders : activeWaiterOrders).length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '36px 20px',
                background: '#FFFFFF',
                borderRadius: '16px',
                border: '1.5px dashed #E2E8F0',
                marginTop: '6px'
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}>🧾</div>
                <h3 style={{ fontFamily: 'inherit', fontSize: '1rem', fontWeight: '800', color: '#0F172A', margin: '0 0 4px 0' }}>
                  {isCustomer ? 'No Active Order Yet' : 'No Active Orders'}
                </h3>
                <p style={{ fontSize: '0.8rem', color: '#64748B', margin: 0 }}>
                  {isCustomer ? 'Add dishes from the Menu to place your table order.' : 'All bills have been settled & closed by admin.'}
                </p>
              </div>
            ) : (
              (isCustomer ? customerTableOrders : activeWaiterOrders).map(o => {
                const cleanTable = String(o.tableNumber || '').replace(/^-+/, '').trim();
                const displayTitle = o.orderType === 'Takeaway' 
                  ? `Token #${o.tokenNumber || o.id}` 
                  : (cleanTable ? `Table ${cleanTable}` : 'Dine-in');
                const displayStatus = o.orderType === 'Takeaway' ? (o.takeawayStatus || o.status || 'Active') : (o.status || 'Active');

                return (
                  <div key={o.id} className="order-card" style={{
                    background: 'white', 
                    padding: '14px', 
                    borderRadius: '14px', 
                    marginBottom: '10px', 
                    border: '1px solid #EEF2F6',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
                  }}>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px'}}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0}}>
                        <strong style={{fontSize: '0.96rem', fontWeight: '800', color: '#0F172A'}}>{displayTitle}</strong>
                        <span style={{fontSize: '0.72rem', fontWeight: '700', color: '#64748B'}}>#{o.id}</span>
                      </div>
                      <span style={{
                        fontSize: '0.72rem',
                        fontWeight: '800',
                        color: displayStatus === 'Preparing' ? '#D97706' : (displayStatus === 'Ready' ? '#059669' : (displayStatus === 'Billed' ? '#64748B' : '#EA580C')),
                        background: displayStatus === 'Preparing' ? '#FEF3C7' : (displayStatus === 'Ready' ? '#D1FAE5' : (displayStatus === 'Billed' ? '#F1F5F9' : '#FFF7ED')),
                        padding: '3px 9px',
                        borderRadius: '999px',
                        flexShrink: 0
                      }}>
                        {displayStatus}
                      </span>
                    </div>
                    <div style={{fontSize: '0.84rem', margin: '8px 0 10px', color: '#334155', background: '#F8FAFC', padding: '8px 10px', borderRadius: '9px', lineHeight: 1.4}}>
                      {o.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                    </div>
                    {isCustomer ? (
                      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px'}}>
                        <strong style={{fontSize: '0.96rem', color: '#0F172A'}}>Total: ₹{o.netTotal || o.total}</strong>
                        <button
                          type="button"
                          onClick={() => triggerTableAssistance('REQUEST_BILL')}
                          style={{
                            background: '#0F172A',
                            color: 'white',
                            border: 'none',
                            padding: '8px 14px',
                            borderRadius: '9px',
                            fontWeight: '700',
                            fontSize: '0.8rem',
                            cursor: 'pointer'
                          }}
                        >
                          Request Bill
                        </button>
                      </div>
                    ) : (
                      <>
                        {o.customerMobile && (
                          <div style={{fontSize: '0.76rem', color: '#EA580C', fontWeight: '600', marginBottom: '8px'}}>
                            {o.customerName || 'Guest'} • {o.customerMobile}
                          </div>
                        )}
                        <button 
                          className="btn-edit-order" 
                          style={{
                            width: '100%',
                            background: '#EA580C', 
                            color: 'white', 
                            border: 'none', 
                            padding: '10px 14px', 
                            borderRadius: '10px', 
                            fontWeight: '800', 
                            fontSize: '0.84rem',
                            cursor: 'pointer'
                          }}
                          onClick={() => {
                            const newCart = {};
                            o.items.forEach(i => newCart[i.id] = i.quantity);
                            setCart(newCart);
                            setTableNumber(cleanTable || o.tableNumber);
                            setEditingOrderId(o.id);
                            setCustomerMobile(o.customerMobile || "");
                            setCustomerName(o.customerName || "");
                            setOrderType(o.orderType || "Dine-in");
                            setWaiterTab("Menu");
                            setShowCart(true);
                          }}
                        >
                          Edit / Add Items
                        </button>
                      </>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Floating Cart Pill */}
      <AnimatePresence>
        {cartCount > 0 && !isMenuOnlyMode && (
          <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }} className="floating-cart">
            <div className="cart-pill" onClick={() => setShowCart(true)}>
              <div className="cart-badge">{cartCount}</div>
              <div className="cart-text">
                <span>{isCustomer ? 'View My Order' : 'View Order Summary'}</span>
                {userRole !== 'waiter' && <small>₹{cartNetTotal}</small>}
              </div>
              <ArrowRight size={20} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation (Waiter vs Customer) */}
      {!isCustomer ? (
        <div className="bottom-nav">
          <button className={`nav-item ${waiterTab === 'Menu' ? 'active' : ''}`} onClick={() => setWaiterTab('Menu')}>
            <UtensilsCrossed size={20} />
            <span>Menu</span>
          </button>
          <button className={`nav-item ${waiterTab === 'Tables' ? 'active' : ''}`} onClick={() => setWaiterTab('Tables')}>
            <Table size={20} />
            <span>Tables</span>
            {busyTablesCount > 0 && <span className="nav-badge-pill">{busyTablesCount}</span>}
          </button>
          <button className={`nav-item ${waiterTab === 'Orders' ? 'active' : ''}`} onClick={() => setWaiterTab('Orders')}>
            <Clock size={20} />
            <span>Last Orders</span>
            {activeWaiterOrders.length > 0 && <span className="nav-badge-pill">{activeWaiterOrders.length}</span>}
          </button>
          <button className={`nav-item ${waiterTab === 'Calls' ? 'active' : ''}`} onClick={() => setWaiterTab('Calls')}>
            <Bell size={20} />
            <span>Calls</span>
            {pendingCallsCount > 0 && <span className="nav-badge-pill alert">{pendingCallsCount}</span>}
          </button>
        </div>
      ) : (
        <div className="bottom-nav">
          <button className={`nav-item ${waiterTab === 'Menu' ? 'active' : ''}`} onClick={() => setWaiterTab('Menu')}>
            <UtensilsCrossed size={20} />
            <span>Menu</span>
          </button>
          <button className={`nav-item ${waiterTab === 'Orders' ? 'active' : ''}`} onClick={() => setWaiterTab('Orders')}>
            <Clock size={20} />
            <span>My Order</span>
            {customerTableOrders.length > 0 && <span className="nav-badge-pill">{customerTableOrders.length}</span>}
          </button>
          <button
            className="nav-item"
            onClick={() => {
              setCustomerViewMode('DELIVERY');
              localStorage.setItem('vrs_customer_mode', 'DELIVERY');
            }}
          >
            <Bike size={20} />
            <span>Delivery</span>
          </button>
          <button
            className="nav-item"
            onClick={() => {
              setIsLoggedIn(false);
              setUserRole(null);
              localStorage.removeItem("isLoggedIn");
              localStorage.removeItem("userRole");
            }}
          >
            <LogOut size={20} />
            <span>Exit</span>
          </button>
        </div>
      )}

      {/* POS Cart & Checkout Sheet */}
      <AnimatePresence>
        {showCart && (
          <div className="modal-bg" onClick={() => setShowCart(false)}>
            <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} className="sheet" onClick={e => e.stopPropagation()}>
              <div className="sheet-bar" />
              <div className="sheet-header">
                <h3>POS Checkout & Order Summary</h3>
                <button onClick={() => setShowCart(false)}><X /></button>
              </div>
              <div className="sheet-content">
                {/* Order Type Selector */}
                <div className="order-type-tabs">
                  <button className={orderType === 'Dine-in' ? 'active' : ''} onClick={() => setOrderType('Dine-in')}>🍽️ Dine-in</button>
                  <button className={orderType === 'Takeaway' ? 'active' : ''} onClick={() => setOrderType('Takeaway')}>📦 Takeaway / Parcel</button>
                </div>

                {/* Customer Details Input */}
                <div className="customer-input-box">
                  <h4>👥 Customer Details (Mobile is Key Identifier)</h4>
                  <div className="form-row-2">
                    <input 
                      type="tel" 
                      placeholder="Customer Mobile (10 Digits) *" 
                      value={customerMobile} 
                      onChange={e => setCustomerMobile(e.target.value)} 
                    />
                    <input 
                      type="text" 
                      placeholder="Customer Name" 
                      value={customerName} 
                      onChange={e => setCustomerName(e.target.value)} 
                    />
                  </div>
                </div>

                {orderType === 'Dine-in' ? (
                  <div className="sheet-table-box">
                    <Table size={18} color="#E8621A" />
                    <input 
                      type="number" 
                      placeholder="Enter Table Number *" 
                      value={tableNumber} 
                      onChange={e => setTableNumber(e.target.value)} 
                    />
                  </div>
                ) : (
                  <div className="parcel-controls-box">
                    <div className="parcel-row">
                      <label>📦 Packaging Container Fee (₹)</label>
                      <input 
                        type="number" 
                        value={packagingCharge} 
                        onChange={e => setPackagingCharge(parseFloat(e.target.value) || 0)} 
                      />
                    </div>
                    <div className="pickup-time-selector">
                      <label>⏰ Estimated Pickup Time</label>
                      <div className="time-pills">
                        {['10 mins', '15 mins', '20 mins', '30 mins'].map(t => (
                          <button 
                            key={t} 
                            type="button"
                            className={estimatedPickupTime === t ? 'active' : ''} 
                            onClick={() => setEstimatedPickupTime(t)}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Items List */}
                <div className="cart-items">
                  {Object.entries(cart).map(([id, qty]) => {
                    const item = menu.find(i => String(i.id) === String(id));
                    if (!item) return null;
                    return (
                      <div key={id} className="cart-item">
                        <div className="item-main">
                          <span className={item.veg ? "veg-symbol" : "nonveg-symbol"} />
                          <div className="item-name">{item.name}</div>
                        </div>
                        <div className="item-ctrl">
                          <button 
                            type="button"
                            onClick={() => {
                             const newCart = {...cart};
                             if (newCart[id] > 1) newCart[id]--;
                             else delete newCart[id];
                             setCart(newCart);
                            }}
                            title="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>
                          <span>{qty}</span>
                          <button 
                            type="button"
                            onClick={() => setCart({...cart, [id]: (cart[id] || 0) + 1})}
                            title="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <div className="item-price">₹{item.price * qty}</div>
                      </div>
                    );
                  })}
                </div>

                <button className="btn-add-more" onClick={() => setShowCart(false)}>
                  <Plus size={16} /> Add More Items
                </button>

                <textarea placeholder="Special instructions (e.g. extra spicy parcel...)" value={specialNotes} onChange={e => setSpecialNotes(e.target.value)} />
                
                {userRole !== 'waiter' && (
                  <div className="total-summary">
                    <div className="row"><span>Subtotal</span><span>₹{cartSubtotal}</span></div>
                    {orderType === 'Takeaway' && <div className="row"><span>Packaging Container Fee</span><span>+ ₹{activePackagingCharge}</span></div>}
                    {discountAmount > 0 && <div className="row green-row"><span>Discount ({appliedOffer?.code})</span><span>- ₹{discountAmount}</span></div>}
                    <div className="row"><span>GST ({settings.gst}%)</span><span>₹{gstAmount}</span></div>
                    <div className="row grand"><span>Net Payable Total</span><span>₹{cartNetTotal}</span></div>
                  </div>
                )}
                
                <button className="btn-order" onClick={placeOrder}>
                  {editingOrderId ? 'Update Order' : 'Confirm Order & Send'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Success Modal */}
      <AnimatePresence>
        {lastOrder && (
          <div className="success-overlay">
            <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="success-modal" style={{ padding: '24px' }}>
              <CheckCircle2 size={64} color="#2e7d32" />
              <h2>{lastOrder.orderType === 'Takeaway' ? 'Parcel Order Taken!' : 'Order is Taken!'}</h2>
              {lastOrder.tokenNumber ? (
                <div className="token-success-badge">PARCEL TOKEN #{lastOrder.tokenNumber}</div>
              ) : (
                lastOrder.tableNumber && (
                  <div className="token-success-badge">TABLE {String(lastOrder.tableNumber).replace(/^[T\s\-]+/, '')}</div>
                )
              )}
              <div className="order-id-badge">Order No: #{lastOrder.id}</div>
              <p style={{ color: '#64748B', fontSize: '0.88rem' }}>
                Sent to Admin Order Page & Kitchen
              </p>
              {userRole !== 'waiter' && (
                <p>Net Bill Total: <strong>₹{lastOrder.netTotal || lastOrder.total}</strong></p>
              )}
              <button className="btn-primary" onClick={() => setLastOrder(null)}>Done</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Table Number Picker Modal (Customer Dine-In) */}
      <AnimatePresence>
        {showTablePickerModal && (
          <div className="cart-overlay" onClick={() => { setShowTablePickerModal(false); setPendingAssistanceType(null); }}>
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              className="cart-sheet"
              style={{ maxHeight: '80vh', padding: '18px 16px 24px' }}
              onClick={e => e.stopPropagation()}
            >
              <div className="sheet-header" style={{ marginBottom: 10 }}>
                <h2 style={{ fontSize: '1.08rem', fontWeight: 800, margin: 0, color: '#0F172A' }}>
                  {pendingAssistanceType === 'CALL_WAITER'
                    ? 'Select Your Table to Call Waiter'
                    : pendingAssistanceType === 'REQUEST_BILL'
                      ? 'Select Your Table to Request Bill'
                      : 'Select Your Table Number'}
                </h2>
                <button
                  type="button"
                  onClick={() => { setShowTablePickerModal(false); setPendingAssistanceType(null); }}
                  style={{ background: '#F1F5F9', border: 'none', width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                >
                  <X size={18} color="#475569" />
                </button>
              </div>
              <p style={{ margin: '0 0 12px', fontSize: '0.8rem', color: '#64748B' }}>
                Tap your table number below so our waiter knows where to assist you.
              </p>
              <div className="tbl-picker-grid">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(num => {
                  const isSelected = String(tableNumber || '').replace(/^[T\s\-]+/i, '').trim() === String(num);
                  return (
                    <button
                      key={num}
                      type="button"
                      className={`tbl-picker-btn ${isSelected ? 'active' : ''}`}
                      onClick={() => confirmCustomerTable(num)}
                    >
                      T-{num}
                    </button>
                  );
                })}
              </div>
              <div className="tbl-custom-row">
                <input
                  type="number"
                  min="1"
                  placeholder="Or enter table # (e.g. 14)"
                  value={customTableInput}
                  onChange={e => setCustomTableInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && customTableInput.trim()) confirmCustomerTable(customTableInput); }}
                />
                <button
                  type="button"
                  disabled={!customTableInput.trim()}
                  onClick={() => confirmCustomerTable(customTableInput)}
                >
                  Confirm
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .waiter-top-bar { display: flex; justify-content: space-between; align-items: center; background: #1A1208; color: white; padding: 10px 14px; }
        .wtb-brand { display: flex; align-items: center; gap: 8px; min-width: 0; }
        .wtb-brand strong { font-size: 0.96rem; font-weight: 800; color: #FFFFFF; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .wtb-right { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
        .wtb-role-pill { font-size: 0.7rem; font-weight: 800; color: #FDBA74; background: rgba(232, 98, 26, 0.22); border: 1px solid rgba(232, 98, 26, 0.4); padding: 3px 9px; border-radius: 999px; flex-shrink: 0; }
        .waiter-logout-btn { background: rgba(239, 68, 68, 0.18); color: #FCA5A5; border: 1px solid rgba(239, 68, 68, 0.35); width: 30px; height: 30px; border-radius: 8px; display: flex; align-items: center; justify-content: center; cursor: pointer; }
        .waiter-subview-pad { padding: 12px 12px 140px; }

        .hero { position: relative; height: 155px; background-size: cover; background-position: center; display: flex; align-items: flex-end; padding: 16px; }
        .hero-exit-btn { position: absolute; top: 12px; right: 12px; background: rgba(15, 23, 42, 0.6); backdrop-filter: blur(6px); color: #FFFFFF; border: 1px solid rgba(255,255,255,0.22); padding: 5px 10px; border-radius: 999px; font-size: 0.72rem; font-weight: 700; display: inline-flex; align-items: center; gap: 5px; cursor: pointer; }
        .hero-top { display: flex; align-items: center; gap: 6px; font-size: 0.68rem; color: #E8621A; font-weight: 700; text-transform: uppercase; margin-bottom: 4px; }
        .hero h1 { color: white; font-size: 1.5rem; line-height: 1.05; margin: 0; }
        .hero p { color: #CBD5E1; font-size: 0.8rem; margin-top: 3px; }

        .menu-only-banner { background: #FEF3C7; color: #92400E; padding: 10px 16px; font-size: 0.85rem; border-bottom: 1px solid #FDE68A; text-align: center; }
        .assistance-alert-banner { position: fixed; top: 14px; left: 50%; transform: translateX(-50%); z-index: 2500; width: min(92vw, 400px); background: #065F46; color: #FFFFFF; padding: 11px 16px; border-radius: 12px; font-size: 0.84rem; font-weight: 700; text-align: center; box-shadow: 0 10px 26px rgba(6, 95, 70, 0.35); border: 1px solid #10B981; }

        .delivery-promo-switch-banner {
          background: #FFF7ED;
          border: 1px solid #FFEDD5;
          padding: 9px 12px;
          margin: 10px 12px;
          border-radius: 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(234, 88, 12, 0.06);
        }
        .dpsb-left {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          flex: 1;
        }
        .dpsb-icon-circle {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: #FFEDD5;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .dpsb-text {
          min-width: 0;
        }
        .dpsb-left strong {
          display: block;
          font-size: 0.86rem;
          font-weight: 800;
          color: #9A3412;
          line-height: 1.2;
        }
        .dpsb-left small {
          display: block;
          font-size: 0.72rem;
          color: #C2410C;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .btn-go-delivery {
          background: #EA580C;
          color: white;
          border: none;
          padding: 7px 12px;
          border-radius: 999px;
          font-weight: 800;
          font-size: 0.75rem;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          white-space: nowrap;
          flex-shrink: 0;
          cursor: pointer;
        }

        .sticky-header { position: sticky; top: 0; background: white; z-index: 100; box-shadow: 0 2px 10px rgba(0,0,0,0.05); border-bottom: 1px solid #F1F5F9; }
        .header-actions { display: flex; align-items: center; padding: 10px 12px; gap: 7px; }
        .table-selector { background: #F8FAFC; border: 1.5px solid #E2E8F0; border-radius: 10px; display: flex; align-items: center; gap: 4px; padding: 0 8px; flex: 0 0 66px; height: 38px; }
        .table-selector input { border: none; background: transparent; width: 100%; min-width: 0; padding: 6px 2px; font-size: 0.84rem; font-weight: 800; color: #0F172A; outline: none; }
        .search-pill { background: #F8FAFC; border: 1.5px solid #E2E8F0; border-radius: 10px; display: flex; align-items: center; gap: 6px; padding: 0 10px; flex: 1; min-width: 0; height: 38px; }
        .search-pill input { border: none; background: transparent; width: 100%; min-width: 0; padding: 6px 0; outline: none; font-size: 0.84rem; font-weight: 600; color: #0F172A; }
        .category-select { height: 38px; max-width: 118px; flex-shrink: 0; border-radius: 10px; border: 1.5px solid #E2E8F0; background: #FFFFFF; padding: 0 8px; font-size: 0.78rem; font-weight: 700; color: #0F172A; outline: none; cursor: pointer; }
        
        .customer-table-pill { background: #E8621A; color: white; padding: 0 11px; height: 38px; display: inline-flex; align-items: center; border-radius: 10px; font-weight: 800; font-size: 0.8rem; flex-shrink: 0; border: none; cursor: pointer; white-space: nowrap; }
        .tbl-picker-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-bottom: 12px; }
        .tbl-picker-btn { height: 42px; border-radius: 10px; border: 1.5px solid #E2E8F0; background: #F8FAFC; color: #0F172A; font-weight: 800; font-size: 0.86rem; cursor: pointer; }
        .tbl-picker-btn.active { background: #E8621A; color: #FFFFFF; border-color: #E8621A; }
        .tbl-custom-row { display: flex; gap: 8px; }
        .tbl-custom-row input { flex: 1; min-width: 0; height: 40px; border-radius: 10px; border: 1.5px solid #E2E8F0; padding: 0 12px; font-size: 0.86rem; font-weight: 700; outline: none; }
        .tbl-custom-row input:focus { border-color: #E8621A; }
        .tbl-custom-row button { background: #0F172A; color: #FFFFFF; border: none; padding: 0 16px; border-radius: 10px; font-weight: 800; font-size: 0.82rem; cursor: pointer; }
        .tbl-custom-row button:disabled { opacity: 0.45; cursor: not-allowed; }
        .customer-assistance-bar { display: flex; gap: 8px; padding: 0 12px 9px; }
        .btn-call-waiter { flex: 1; background: #FFFBEB; color: #92400E; border: 1px solid #FDE68A; padding: 7px 10px; border-radius: 9px; font-weight: 700; font-size: 0.78rem; display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer; }
        .btn-req-bill { flex: 1; background: #EFF6FF; color: #1E40AF; border: 1px solid #BFDBFE; padding: 7px 10px; border-radius: 9px; font-weight: 700; font-size: 0.78rem; display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer; }

        .category-scroll { display: flex; overflow-x: auto; padding: 0 12px 12px; gap: 8px; }
        .category-scroll button { flex: 0 0 auto; padding: 8px 16px; border-radius: 50px; border: 1px solid #EEE; background: white; font-size: 0.8rem; font-weight: 600; color: #666; }
        .category-scroll button.active { background: var(--primary); color: white; border-color: var(--primary); }

        .menu-section { padding: 12px 12px 140px; }
        .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
        .section-header h2 { font-family: inherit; font-size: 0.95rem; font-weight: 800; color: #0F172A; margin: 0; }
        .section-count-pill { font-size: 0.72rem; font-weight: 700; color: #64748B; background: #FFFFFF; border: 1px solid #E2E8F0; padding: 2px 8px; border-radius: 999px; }

        .menu-card { background: white; border-radius: 12px; padding: 10px 12px; display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 8px; box-shadow: 0 2px 6px rgba(0,0,0,0.03); border: 1px solid #EEF2F6; }
        .item-info { display: flex; flex-direction: column; gap: 2px; flex: 1; min-width: 0; }
        .dot-name { display: flex; align-items: center; gap: 7px; min-width: 0; }
        .dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .dot.veg { background: #2e7d32; box-shadow: 0 0 0 2px white, 0 0 0 3px #2e7d32; }
        .dot.non-veg { background: #c62828; box-shadow: 0 0 0 2px white, 0 0 0 3px #c62828; }
        .item-no { font-size: 0.68rem; color: #64748B; font-weight: 700; background: #F1F5F9; padding: 2px 6px; border-radius: 5px; flex-shrink: 0; }
        .price-and-actions { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
        .item-name { font-weight: 700; font-size: 0.88rem; color: #0F172A; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .item-price { color: var(--primary); font-weight: 800; font-size: 0.88rem; font-variant-numeric: tabular-nums; white-space: nowrap; }

        .qty-ctrl { display: flex; align-items: center; gap: 8px; background: #FFF5F0; border-radius: 9px; padding: 3px; }
        .qty-ctrl button { background: var(--primary); color: white; border: none; width: 26px; height: 26px; border-radius: 7px; display: flex; align-items: center; justify-content: center; cursor: pointer; }
        .qty-ctrl span { font-weight: 800; font-size: 0.84rem; min-width: 18px; text-align: center; }
        .btn-add { background: white; border: 1.5px solid var(--primary); color: var(--primary); padding: 6px 14px; border-radius: 9px; font-weight: 800; font-size: 0.78rem; cursor: pointer; }

        .floating-cart { position: fixed; bottom: 72px; left: 14px; right: 14px; z-index: 1000; }
        .cart-pill { background: var(--accent); color: white; padding: 12px 20px; border-radius: 50px; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 10px 30px rgba(0,0,0,0.3); cursor: pointer; }
        .cart-badge { background: var(--primary); width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700; }
        .cart-text { flex: 1; margin-left: 12px; display: flex; flex-direction: column; }
        .cart-text span { font-weight: 700; font-size: 0.95rem; }
        .cart-text small { opacity: 0.7; font-size: 0.75rem; }

        .bottom-nav { position: fixed; bottom: 0; left: 0; right: 0; width: 100%; background: white; display: flex; justify-content: space-around; padding: 8px 6px; border-top: 1px solid #EEF2F6; box-shadow: 0 -2px 10px rgba(15,23,42,0.04); z-index: 999; }
        .nav-item { position: relative; border: none; background: none; display: flex; flex-direction: column; align-items: center; gap: 3px; color: #64748B; cursor: pointer; padding: 4px 10px; }
        .nav-item.active { color: var(--primary); }
        .nav-item span { font-size: 0.68rem; font-weight: 700; }
        .nav-badge-pill { position: absolute; top: 0; right: 4px; background: var(--primary); color: white; font-size: 0.62rem; font-weight: 800; min-width: 16px; height: 16px; padding: 0 4px; border-radius: 999px; display: flex; align-items: center; justify-content: center; }
        .nav-badge-pill.alert { background: #DC2626; }

        .modal-bg { position: fixed; top: 0; bottom: 0; left: 0; right: 0; background: rgba(0,0,0,0.5); z-index: 2000; display: flex; flex-direction: column; justify-content: flex-end; }
        .sheet { position: relative; width: 100%; box-sizing: border-box; background: white; border-radius: 24px 24px 0 0; padding: 18px 18px 28px; max-height: 90vh; max-height: 90dvh; display: flex; flex-direction: column; }
        .sheet-bar { width: 40px; height: 4px; background: #DDD; border-radius: 2px; margin: 0 auto 12px; flex-shrink: 0; }
        .sheet-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; flex-shrink: 0; }
        .sheet-header button { background: #F5F5F5; border: none; padding: 6px; border-radius: 50%; }
        .sheet-content { padding: 4px 2px 24px; max-height: calc(90dvh - 90px); overflow-y: auto; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; -webkit-overflow-scrolling: touch; }

        .order-type-tabs { display: flex; background: #F5F5F5; padding: 4px; border-radius: 12px; gap: 4px; }
        .order-type-tabs button { flex: 1; padding: 10px; border: none; border-radius: 10px; font-weight: 700; color: #555; background: transparent; cursor: pointer; }
        .order-type-tabs button.active { background: white; color: #E8621A; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }

        .customer-input-box { background: #F9FAFB; padding: 12px; border-radius: 12px; border: 1px solid #EEF0F2; }
        .customer-input-box h4 { font-size: 0.8rem; color: #444; margin-bottom: 8px; }
        .form-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .customer-input-box input { width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #DDD; outline: none; font-size: 0.85rem; }

        .parcel-controls-box { background: #FFF7ED; border: 1px solid #FFEDD5; padding: 12px; border-radius: 12px; display: flex; flex-direction: column; gap: 10px; }
        .parcel-row { display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem; color: #C2410C; font-weight: 700; }
        .parcel-row input { width: 80px; padding: 6px; border-radius: 6px; border: 1px solid #FDBA74; text-align: center; font-weight: bold; }

        .pickup-time-selector { display: flex; flex-direction: column; gap: 6px; }
        .pickup-time-selector label { font-size: 0.75rem; color: #C2410C; font-weight: 700; }
        .time-pills { display: flex; gap: 6px; flex-wrap: wrap; }
        .time-pills button { background: white; border: 1px solid #FDBA74; color: #9A3412; padding: 6px 12px; border-radius: 50px; font-weight: 700; font-size: 0.75rem; cursor: pointer; }
        .time-pills button.active { background: #EA580C; color: white; border-color: #EA580C; }

        .sheet-table-box {
          background: #F8FAFC;
          padding: 12px 16px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          gap: 12px;
          border: 1.5px solid #E2E8F0;
          transition: border-color 0.15s, box-shadow 0.15s;
          margin-bottom: 12px;
        }
        .sheet-table-box:focus-within {
          border-color: #EA580C;
          background: #FFFFFF;
          box-shadow: 0 0 0 3px rgba(234, 88, 12, 0.1);
        }
        .sheet-table-box input {
          border: none;
          background: transparent;
          font-size: 0.95rem;
          font-weight: 700;
          color: #0F172A;
          width: 100%;
          outline: none;
        }

        /* Cart Items & Stepper Styling */
        .cart-items {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 8px;
        }
        .cart-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 14px;
          background: #FFFFFF;
          border: 1px solid #F1F5F9;
          border-radius: 14px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
          gap: 12px;
        }
        .item-main {
          display: flex;
          align-items: center;
          gap: 10px;
          flex: 1;
          min-width: 0;
        }
        .item-name {
          font-weight: 700;
          font-size: 0.95rem;
          color: #0F172A;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* FSSAI Standard Veg & Non-Veg Badges */
        .veg-symbol {
          width: 15px;
          height: 15px;
          border: 1.5px solid #16A34A;
          border-radius: 3px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #FFFFFF;
          flex-shrink: 0;
        }
        .veg-symbol::after {
          content: '';
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #16A34A;
        }
        .nonveg-symbol {
          width: 15px;
          height: 15px;
          border: 1.5px solid #DC2626;
          border-radius: 3px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #FFFFFF;
          flex-shrink: 0;
        }
        .nonveg-symbol::after {
          content: '';
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #DC2626;
        }

        /* Custom Modern Stepper Button (- 1 +) */
        .item-ctrl {
          display: flex;
          align-items: center;
          background: #FFF7ED;
          border: 1.5px solid #FDBA74;
          border-radius: 10px;
          padding: 2px 4px;
          gap: 6px;
          flex-shrink: 0;
        }
        .item-ctrl button {
          background: transparent;
          border: none;
          color: #EA580C;
          width: 26px;
          height: 26px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.15s, transform 0.1s;
          padding: 0;
        }
        .item-ctrl button:hover {
          background: #FED7AA;
        }
        .item-ctrl button:active {
          transform: scale(0.9);
        }
        .item-ctrl span {
          font-size: 0.9rem;
          font-weight: 800;
          color: #9A3412;
          min-width: 16px;
          text-align: center;
        }

        .item-price {
          font-size: 0.95rem;
          font-weight: 800;
          color: #EA580C;
          min-width: 50px;
          text-align: right;
          flex-shrink: 0;
        }

        .btn-add-more {
          width: 100%;
          padding: 12px;
          border-radius: 12px;
          border: 1.5px dashed #FDBA74;
          background: #FFFDF9;
          color: #EA580C;
          font-weight: 700;
          font-size: 0.88rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          transition: all 0.15s;
          margin: 6px 0 10px;
        }
        .btn-add-more:hover {
          background: #FFF7ED;
          border-color: #EA580C;
        }

        .sheet textarea {
          width: 100%;
          box-sizing: border-box;
          background: #F8FAFC;
          border: 1.5px solid #E2E8F0;
          padding: 12px 14px;
          border-radius: 14px;
          min-height: 72px;
          font-family: inherit;
          font-size: 0.88rem;
          color: #0F172A;
          outline: none;
          resize: vertical;
          line-height: 1.4;
          transition: border-color 0.15s, background 0.15s;
          flex-shrink: 0;
          margin-bottom: 4px;
        }
        .sheet textarea:focus {
          border-color: #EA580C;
          background: #FFFFFF;
        }
        .total-summary { background: #F9F9F9; padding: 14px; border-radius: 16px; flex-shrink: 0; }
        .row { display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 0.85rem; color: #666; }
        .green-row { color: #16A34A; font-weight: 700; }
        .grand { border-top: 1px dashed #DDD; padding-top: 8px; margin-top: 6px; font-weight: 800; color: #000; font-size: 1.1rem; }
        .btn-order { 
          width: 100%; 
          background: var(--primary); 
          color: white; 
          border: none; 
          padding: 16px; 
          border-radius: 16px; 
          font-weight: 700; 
          font-size: 1.1rem; 
          cursor: pointer; 
          flex-shrink: 0;
          margin-top: 4px;
        }

        .success-overlay { position: fixed; top: 0; bottom: 0; left: 0; right: 0; background: white; z-index: 3000; display: flex; align-items: center; justify-content: center; }
        .success-modal { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 15px; }
        .token-success-badge { background: #FEF3C7; color: #B45309; padding: 6px 18px; border-radius: 50px; font-weight: 900; font-size: 1.1rem; }
        .order-id-badge { background: #F0F7F0; color: #2e7d32; padding: 8px 20px; border-radius: 50px; font-weight: 800; font-size: 1.2rem; }

        /* Desktop Top Nav Strip Hidden on Mobile/Tablet */
        .desktop-nav-strip { display: none; }

        /* Desktop & Tablet ("System") Layout — Preserves <768px Mobile UI */
        @media (min-width: 768px) {
          .waiter-portal { padding-bottom: 108px; background: #F8FAFC; min-height: 100vh; }
          .waiter-top-bar { padding: 12px 28px; }
          .hero { max-width: 1200px; margin: 0 auto; height: 210px; border-radius: 0 0 24px 24px; padding: 24px 28px; }
          .hero h1 { font-size: 1.85rem; }
          .header-actions,
          .customer-assistance-bar { max-width: 1200px; margin: 0 auto; padding-left: 24px; padding-right: 24px; }
          .header-actions { padding-top: 12px; padding-bottom: 10px; gap: 10px; }
          .customer-assistance-bar { padding-bottom: 12px; max-width: 560px; }
          .category-select { max-width: 210px; }
          .delivery-promo-switch-banner { max-width: 1152px; margin: 14px auto; padding: 12px 18px; }
          .menu-section,
          .active-orders-section,
          .waiter-subview-pad { max-width: 1200px; margin: 0 auto; padding: 18px 24px 120px !important; }
          .menu-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
          .menu-card { margin-bottom: 0; height: 100%; padding: 12px 14px; }
          .order-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
          .order-list .order-card { margin-bottom: 0 !important; height: 100%; display: flex; flex-direction: column; justify-content: space-between; }
          .floating-cart { max-width: 520px; left: 0; right: 0; margin: 0 auto; bottom: 86px; }
          .bottom-nav { max-width: 560px; left: 0; right: 0; margin: 0 auto 14px; border-radius: 18px; border: 1px solid #E2E8F0; box-shadow: 0 10px 30px rgba(15, 23, 42, 0.1); padding: 8px 16px; }
          .modal-bg,
          .cart-overlay { justify-content: center; align-items: center; padding: 24px; }
          .sheet,
          .cart-sheet { max-width: 540px; border-radius: 24px; max-height: 85vh; box-shadow: 0 24px 60px rgba(15, 23, 42, 0.25); }
          .sheet-bar { display: none; }
        }
        @media (min-width: 1024px) {
          .desktop-nav-strip { display: block; background: #1A1208; color: #FFFFFF; border-bottom: 1px solid rgba(255,255,255,0.08); position: sticky; top: 0; z-index: 200; }
          .dns-inner { max-width: 1200px; margin: 0 auto; padding: 10px 24px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
          .dns-brand { display: flex; align-items: center; gap: 9px; }
          .dns-brand strong { font-size: 1rem; font-weight: 800; color: #FFFFFF; }
          .dns-role-badge { font-size: 0.72rem; font-weight: 800; color: #FDBA74; background: rgba(232,98,26,0.22); border: 1px solid rgba(232,98,26,0.4); padding: 2px 9px; border-radius: 999px; }
          .dns-tabs { display: flex; align-items: center; gap: 6px; background: rgba(255,255,255,0.06); padding: 4px; border-radius: 12px; }
          .dns-tabs button { border: none; background: transparent; color: #CBD5E1; font-size: 0.82rem; font-weight: 700; padding: 7px 14px; border-radius: 9px; display: inline-flex; align-items: center; gap: 6px; cursor: pointer; }
          .dns-tabs button.active { background: #E8621A; color: #FFFFFF; }
          .dns-badge { background: rgba(255,255,255,0.22); color: #FFFFFF; font-size: 0.68rem; font-weight: 800; padding: 1px 6px; border-radius: 999px; }
          .dns-badge.alert { background: #DC2626; }
          .dns-logout-btn { background: rgba(239,68,68,0.16); color: #FCA5A5; border: 1px solid rgba(239,68,68,0.35); padding: 7px 13px; border-radius: 9px; font-size: 0.8rem; font-weight: 700; display: inline-flex; align-items: center; gap: 6px; cursor: pointer; }
          .waiter-top-bar,
          .bottom-nav { display: none !important; }
          .floating-cart { bottom: 24px; }
          .app-container { padding-bottom: 40px; }
          .menu-section,
          .active-orders-section,
          .waiter-subview-pad { padding-bottom: 48px !important; }
        }
        @media (min-width: 1120px) {
          .menu-list { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
          .order-list { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
        }
      `}</style>
    </div>
  );
};

const MenuCard = ({ item, isWaiter, qty, onAdd, onRemove }) => (
  <div className="menu-card">
    <div className="item-info">
      <div className="dot-name">
        <span className={`dot ${item.veg ? 'veg' : 'non-veg'}`} />
        <span className="item-no">#{item.no}</span>
        <span className="item-name">{item.name}</span>
      </div>
    </div>
    <div className="price-and-actions">
      <span className="item-price">₹{item.price}</span>
      <div className="item-actions">
        {qty > 0 ? (
          <div className="qty-ctrl">
            <button onClick={onRemove}><Minus size={16} /></button>
            <span>{qty}</span>
            <button onClick={onAdd}><Plus size={16} /></button>
          </div>
        ) : (
          <button className="btn-add" onClick={onAdd}>ADD</button>
        )}
      </div>
    </div>
  </div>
);

const UnifiedLogin = ({ onLogin, settings }) => {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [loginError, setLoginError] = useState("");

  const handleLogin = (e) => {
    if (e) e.preventDefault();
    const u = user.trim().toLowerCase();
    if (u === "admin" && pass === "vrs2024") {
      setLoginError("");
      onLogin('admin');
    } else if (u === "waiter" && pass === "waiter") {
      setLoginError("");
      onLogin('waiter');
    } else if (u === "kitchen" && pass === "kitchen") {
      setLoginError("");
      onLogin('kitchen');
    } else {
      setLoginError("Invalid username or password (admin / waiter / kitchen)");
    }
  };

  return (
    <div className="unified-login-screen">
      <div className="unified-login-card">
        <div className="ulc-brand-badge">
          <ChefHat size={28} color="#EA580C" />
        </div>
        <h1 className="ulc-title">{settings.name}</h1>
        <p className="ulc-tagline">{settings.tagline || "Fresh & Tasty Restaurant Menu"}</p>

        {/* Customer Entry */}
        <div className="ulc-customer-box">
          <span className="ulc-section-label">Customer Access</span>

          <button 
            type="button"
            className="ulc-btn-delivery"
            onClick={() => onLogin('customer', 'DELIVERY')}
          >
            <Bike size={18} />
            <span>Order Online Delivery</span>
          </button>

          <button 
            type="button"
            className="ulc-btn-dinein"
            onClick={() => onLogin('customer', 'DINE_IN')}
          >
            <UtensilsCrossed size={16} />
            <span>Dine-In / Table Menu</span>
          </button>
        </div>

        <div className="ulc-divider">
          <span />
          <small>STAFF SIGN IN</small>
          <span />
        </div>

        <form onSubmit={handleLogin} className="ulc-staff-form" autoComplete="off">
          <input 
            name="staff_username"
            autoComplete="off"
            placeholder="Username (admin / waiter / kitchen)" 
            value={user} 
            onChange={e => { setUser(e.target.value); setLoginError(""); }} 
          />
          <input 
            name="staff_passcode"
            type="password" 
            autoComplete="new-password"
            placeholder="Password" 
            value={pass} 
            onChange={e => { setPass(e.target.value); setLoginError(""); }} 
          />

          {loginError && <p className="ulc-error-msg">{loginError}</p>}

          <button type="submit" className="ulc-btn-signin">
            Sign In
          </button>
        </form>
      </div>

      <style>{`
        .unified-login-screen {
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #F8FAFC;
          padding: 16px;
          box-sizing: border-box;
        }
        .unified-login-card {
          background: #FFFFFF;
          width: 100%;
          max-width: 400px;
          border-radius: 22px;
          padding: 26px 20px 22px;
          border: 1px solid #EEF2F6;
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
          text-align: center;
          box-sizing: border-box;
        }
        .ulc-brand-badge {
          width: 54px;
          height: 54px;
          border-radius: 16px;
          background: #FFF7ED;
          border: 1px solid #FFEDD5;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 12px;
        }
        .ulc-title {
          font-family: inherit;
          font-size: 1.45rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0 0 4px;
        }
        .ulc-tagline {
          font-size: 0.84rem;
          color: #64748B;
          margin: 0 0 18px;
        }
        .ulc-customer-box {
          background: #FFFBF7;
          border: 1px solid #FFEDD5;
          border-radius: 16px;
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .ulc-section-label {
          font-size: 0.7rem;
          font-weight: 800;
          color: #C2410C;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          margin-bottom: 2px;
        }
        .ulc-btn-delivery {
          width: 100%;
          padding: 12px 14px;
          border-radius: 12px;
          border: none;
          background: #EA580C;
          color: #FFFFFF;
          font-weight: 800;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          white-space: nowrap;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(234, 88, 12, 0.25);
        }
        .ulc-btn-dinein {
          width: 100%;
          padding: 11px 14px;
          border-radius: 12px;
          border: 1.5px solid #E2E8F0;
          background: #FFFFFF;
          color: #1E293B;
          font-weight: 700;
          font-size: 0.86rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          white-space: nowrap;
          cursor: pointer;
        }
        .ulc-divider {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 16px 0 14px;
          color: #94A3B8;
        }
        .ulc-divider span {
          flex: 1;
          height: 1px;
          background: #E2E8F0;
        }
        .ulc-divider small {
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.5px;
        }
        .ulc-staff-form {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .ulc-staff-form input {
          width: 100%;
          box-sizing: border-box;
          padding: 11px 13px;
          border-radius: 11px;
          border: 1.5px solid #E2E8F0;
          background: #F8FAFC;
          font-size: 0.88rem;
          font-weight: 600;
          color: #0F172A;
          outline: none;
        }
        .ulc-staff-form input:focus {
          border-color: #EA580C;
          background: #FFFFFF;
        }
        .ulc-error-msg {
          font-size: 0.75rem;
          font-weight: 700;
          color: #DC2626;
          margin: 0;
          text-align: left;
        }
        .ulc-btn-signin {
          width: 100%;
          padding: 12px;
          border-radius: 12px;
          border: none;
          background: #0F172A;
          color: #FFFFFF;
          font-size: 0.92rem;
          font-weight: 800;
          cursor: pointer;
          margin-top: 2px;
        }
      `}</style>
    </div>
  );
};

// Expanded Admin Dashboard
const AdminDashboard = ({ 
  orders, setOrders, onLogout, menu, setMenu, settings, setSettings, 
  customers, setCustomers, offers, setOffers, expenses, setExpenses,
  tableRequests, setTableRequests, onSelectTableForOrder 
}) => {
  const [tab, setTab] = useState("Orders");
  const [printingOrder, setPrintingOrder] = useState(null);

  const pendingRequestsCount = tableRequests.filter(r => r.status !== 'Resolved').length;

  const updateStatus = (id, status) => {
    const isBilledStatus = status === 'Billed' || status === 'Paid' || status === 'Closed';
    const nowIso = new Date().toISOString();
    setOrders(prev => prev.map(o => o.id === id ? { 
      ...o, 
      status,
      ...(isBilledStatus ? { 
        takeawayStatus: 'Billed', 
        isBilled: true, 
        isClosed: true, 
        paymentStatus: 'Paid', 
        billedAt: nowIso 
      } : {})
    } : o));

    try {
      fetch(`/api/orders/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          status, 
          ...(isBilledStatus ? { 
            paymentStatus: 'Paid', 
            isBilled: true, 
            isClosed: true, 
            takeawayStatus: 'Billed',
            billedAt: nowIso
          } : {})
        })
      }).catch(() => {});
    } catch (e) {}
  };

  const updateTakeawayStatus = (id, takeawayStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, takeawayStatus } : o));
  };

  const updateDeliveryStatus = (id, deliveryStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { 
      ...o, 
      deliveryStatus,
      status: deliveryStatus === 'Delivered' ? 'Ready' : (deliveryStatus === 'Dispatched' ? 'Ready' : 'Confirmed')
    } : o));
  };

  const assignDeliveryRider = (id, partner) => {
    setOrders(prev => prev.map(o => o.id === id ? { 
      ...o, 
      deliveryPartner: partner,
      deliveryStatus: 'Dispatched'
    } : o));
  };

  const activeDeliveryOrdersCount = orders.filter(o => 
    o.orderType === 'Delivery' && 
    (o.deliveryStatus || o.status) !== 'Delivered' && 
    (o.deliveryStatus || o.status) !== 'Completed' &&
    o.status !== 'Billed'
  ).length;

  const handlePrint = (order) => {
    setPrintingOrder(order);
    setTimeout(() => {
      window.print();
      updateStatus(order.id, 'Billed');
    }, 500);
  };

  const sendWhatsAppBill = (order) => {
    const mob = order.customerMobile || "9000000000";
    const cleanMob = mob.replace(/\D/g, '');
    const formattedMob = cleanMob.length === 10 ? `91${cleanMob}` : cleanMob;
    
    const itemsStr = order.items.map(i => `${i.quantity}x ${i.name} = ₹${i.price * i.quantity}`).join('\n');
    const msg = `🧾 *${settings.name} - Digital Receipt*\nOrder: #${order.id} | ${order.tokenNumber ? `TOKEN #${order.tokenNumber}` : `Table: ${order.tableNumber}`}\nDate: ${new Date().toLocaleString()}\n\nItems:\n${itemsStr}\n--------------------\nSubtotal: ₹${order.subtotal || order.total}\n${order.packagingCharge > 0 ? `Packaging Container Fee: +₹${order.packagingCharge}\n` : ''}${order.deliveryFee > 0 ? `Delivery Fee: +₹${order.deliveryFee}\n` : ''}GST (${settings.gst}%): ₹${Math.round(((order.subtotal || order.total) * settings.gst)/100)}\nDiscount: ₹${order.discountAmount || 0}\n*TOTAL PAYABLE: ₹${order.netTotal || order.total}*\nPayment Method: ${order.paymentMethod || 'Cash'}\n--------------------\nThank you for dining with us! 🙏`;
    
    const url = `https://wa.me/${formattedMob}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="dashboard">
      <div className="dash-header">
        <div className="row">
          <div className="brand-title">
            <h2>{settings.name} Admin Panel</h2>
          </div>
          <button className="btn-logout" onClick={onLogout} title="Logout"><LogOut size={18} /> Logout</button>
        </div>
        
        <div className="dash-tabs">
          <button className={tab === 'Orders' ? 'active' : ''} onClick={() => setTab('Orders')}><ShoppingBag size={14}/> Orders</button>
          <button className={tab === 'Delivery' ? 'active' : ''} onClick={() => setTab('Delivery')}>
            <Bike size={14}/> Online Delivery
            {activeDeliveryOrdersCount > 0 && <span className="tab-badge">{activeDeliveryOrdersCount}</span>}
          </button>
          <button className={tab === 'Takeaway' ? 'active' : ''} onClick={() => setTab('Takeaway')}><Box size={14}/> Parcel Pipeline</button>
          <button className={tab === 'Tables' ? 'active' : ''} onClick={() => setTab('Tables')}><Table size={14}/> Tables Grid</button>
          <button className={tab === 'QRGen' ? 'active' : ''} onClick={() => setTab('QRGen')}><QrCode size={14}/> QR Generator</button>
          <button className={tab === 'Assistance' ? 'active' : ''} onClick={() => setTab('Assistance')}>
            <Bell size={14}/> Calls
            {pendingRequestsCount > 0 && <span className="tab-badge">{pendingRequestsCount}</span>}
          </button>
          <button className={tab === 'CRM' ? 'active' : ''} onClick={() => setTab('CRM')}><Users size={14}/> Customer CRM</button>
          <button className={tab === 'WhatsApp' ? 'active' : ''} onClick={() => setTab('WhatsApp')}><MessageSquare size={14}/> WhatsApp</button>
          <button className={tab === 'Offers' ? 'active' : ''} onClick={() => setTab('Offers')}><TagIcon size={14}/> Offers & Coupons</button>
          <button className={tab === 'Reports' ? 'active' : ''} onClick={() => setTab('Reports')}><TrendingUp size={14}/> Reports & Analytics</button>
          <button className={tab === 'Expenses' ? 'active' : ''} onClick={() => setTab('Expenses')}><DollarSign size={14}/> Expenses</button>
          <button className={tab === 'Menu' ? 'active' : ''} onClick={() => setTab('Menu')}><Package size={14}/> Menu Mgmt</button>
          <button className={tab === 'Settings' ? 'active' : ''} onClick={() => setTab('Settings')}><Settings size={14}/> Settings</button>
        </div>
      </div>

      <div className="dash-content">
        {tab === 'Orders' && (
          <div className="order-list">
            {orders.map(o => (
              <div key={o.id} className={`order-card ${(o.status || 'Pending').toLowerCase()}`}>
                <div className="card-top">
                  <span className="table-tag">
                    {o.tokenNumber ? `Token #${o.tokenNumber}` : `T-${String(o.tableNumber || '').replace(/^[T\s\-]+/, '') || '1'}`} ({o.orderType || 'Dine-in'})
                  </span>
                  <span className={`status-badge ${(o.status || 'Pending').toLowerCase()}`}>{o.status}</span>
                </div>
                <div className="card-meta">
                  <span>Order #{o.id}</span>
                  <strong className="net-amt">₹{o.netTotal || o.total}</strong>
                </div>

                {o.customerMobile && (
                  <div className="cust-row-info">
                    📱 {o.customerName ? `${o.customerName} (${o.customerMobile})` : o.customerMobile}
                  </div>
                )}

                <div className="card-items">
                  {o.items.map((i, idx) => <div key={idx}>{i.quantity}x {i.name} (₹{i.price * i.quantity})</div>)}
                </div>

                {o.packagingCharge > 0 && <div className="pkg-fee-tag">📦 Packaging Fee: +₹{o.packagingCharge}</div>}
                {o.discountAmount > 0 && <div className="discount-tag-row">🏷️ Discount ({o.discountCode}): -₹{o.discountAmount}</div>}

                <div className="card-btns">
                  {o.status === 'Billed' ? (
                    <button 
                      className="btn-billed-done" 
                      style={{ background: '#DCFCE7', color: '#16A34A', border: '1px solid #86EFAC', borderRadius: 10, padding: '7px 12px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}
                      onClick={() => alert(`Order #${o.id} is already Billed and stored in the Billing page!`)}
                    >
                      <CheckCircle2 size={13} /> Billed
                    </button>
                  ) : (
                    <button 
                      className="btn-bill" 
                      style={{ background: '#EA580C', color: 'white', border: 'none', borderRadius: 10, padding: '7px 12px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}
                      onClick={() => {
                        updateStatus(o.id, 'Billed');
                        alert(`✅ Order #${o.id} Billed & Saved to Billing Page!`);
                      }}
                    >
                      <Receipt size={13} /> Bill
                    </button>
                  )}
                  <button className="btn-wa-bill" onClick={() => sendWhatsAppBill(o)}>
                    <Send size={13} /> WA Bill
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'Delivery' && (
          <DeliveryManagement 
            orders={orders}
            onUpdateDeliveryStatus={updateDeliveryStatus}
            onAssignRider={assignDeliveryRider}
            onPrintDeliveryBill={handlePrint}
            settings={settings}
          />
        )}

        {tab === 'Takeaway' && (
          <TakeawayManagement 
            orders={orders}
            onUpdateTakeawayStatus={updateTakeawayStatus}
            onPrintBill={handlePrint}
            settings={settings}
          />
        )}

        {tab === 'Tables' && (
          <LiveTableOverview 
            orders={orders} 
            onSelectTable={(tblNo, ord) => onSelectTableForOrder(tblNo, ord)}
            onPrintBill={handlePrint}
          />
        )}

        {tab === 'QRGen' && (
          <QRTableGenerator settings={settings} totalTablesCount={20} />
        )}

        {tab === 'Assistance' && (
          <CustomerAssistance 
            requests={tableRequests}
            onResolveRequest={(reqId) => {
              setTableRequests(tableRequests.map(r => r.id === reqId ? { ...r, status: 'Resolved', resolvedAt: new Date().toISOString() } : r));
            }}
            onClearAll={() => setTableRequests(tableRequests.filter(r => r.status !== 'Resolved'))}
          />
        )}

        {tab === 'CRM' && (
          <CustomerCRM 
            customers={customers} 
            orders={orders} 
            onSaveCustomer={(cust) => {
              const existingIdx = customers.findIndex(c => c.id === cust.id || c.mobile === cust.mobile);
              if (existingIdx !== -1) {
                const updated = [...customers];
                updated[existingIdx] = cust;
                setCustomers(updated);
              } else {
                setCustomers([cust, ...customers]);
              }
            }}
            onSendWhatsApp={(cust, tpl) => {
              setTab('WhatsApp');
            }}
          />
        )}

        {tab === 'WhatsApp' && (
          <CustomerCommunication 
            customers={customers} 
            orders={orders} 
            settings={settings} 
          />
        )}

        {tab === 'Offers' && (
          <OffersEngine 
            offers={offers}
            onSaveOffer={(newOff) => setOffers([newOff, ...offers])}
            onDeleteOffer={(offId) => setOffers(offers.filter(o => o.id !== offId))}
            onToggleOffer={(offId) => setOffers(offers.map(o => o.id === offId ? { ...o, isActive: !o.isActive } : o))}
          />
        )}

        {tab === 'Reports' && (
          <ReportsAnalytics orders={orders} expenses={expenses} customers={customers} />
        )}

        {tab === 'Expenses' && (
          <ExpenseTracker 
            expenses={expenses}
            onAddExpense={(exp) => setExpenses([exp, ...expenses])}
            onDeleteExpense={(expId) => setExpenses(expenses.filter(e => e.id !== expId))}
          />
        )}

        {tab === 'Menu' && <MenuMgmt menu={menu} setMenu={setMenu} />}
        {tab === 'Settings' && <SettingsEditor settings={settings} setSettings={setSettings} />}
      </div>

      {/* Printable Thermal Receipt */}
      {printingOrder && (
        <div className="print-only">
          <div className="receipt-header">
            <h2>{settings.name}</h2>
            <p>{settings.tagline}</p>
            {printingOrder.orderType === 'Delivery' && (
              <p style={{fontSize: '13px', fontWeight: 'bold', marginTop: '4px'}}>*** ONLINE HOME DELIVERY SLIP ***</p>
            )}
            <hr />
          </div>
          <div className="receipt-meta">
            {printingOrder.orderType === 'Delivery' ? (
              <>
                <p style={{fontSize: '15px', fontWeight: 'bold'}}>DELIVERY TOKEN #{printingOrder.tokenNumber || printingOrder.id}</p>
                <p><strong>Customer:</strong> {printingOrder.customerName} ({printingOrder.customerMobile})</p>
                <p><strong>Deliver To:</strong> {printingOrder.deliveryAddress?.houseNo}, {printingOrder.deliveryAddress?.streetArea}</p>
                {printingOrder.deliveryAddress?.landmark && <p><strong>Landmark:</strong> {printingOrder.deliveryAddress.landmark}</p>}
                <p><strong>PIN:</strong> {printingOrder.deliveryAddress?.pincode}</p>
                {printingOrder.deliveryInstructions && <p><strong>Note:</strong> {printingOrder.deliveryInstructions}</p>}
                {printingOrder.deliveryPartner && (
                  <p><strong>Assigned Rider:</strong> {printingOrder.deliveryPartner.name} ({printingOrder.deliveryPartner.phone})</p>
                )}
              </>
            ) : printingOrder.tokenNumber ? (
              <p style={{fontSize: '16px', fontWeight: 'bold'}}>PARCEL TOKEN #{printingOrder.tokenNumber}</p>
            ) : (
              <p><strong>Table:</strong> {printingOrder.tableNumber}</p>
            )}
            <p><strong>Order ID:</strong> #{printingOrder.id}</p>
            <p><strong>Order Type:</strong> {printingOrder.orderType || 'Dine-in'}</p>
            {printingOrder.estimatedPickupTime && <p><strong>Pickup Time:</strong> {printingOrder.estimatedPickupTime}</p>}
            {printingOrder.customerMobile && printingOrder.orderType !== 'Delivery' && (
              <p><strong>Customer:</strong> {printingOrder.customerName} ({printingOrder.customerMobile})</p>
            )}
            <p><strong>Date:</strong> {new Date().toLocaleString()}</p>
            <hr />
          </div>
          <table className="receipt-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Qty</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {printingOrder.items.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>₹{item.price * item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <hr />
          <div className="receipt-total">
            <div className="row"><span>Subtotal</span><span>₹{printingOrder.subtotal || printingOrder.total}</span></div>
            {printingOrder.packagingCharge > 0 && <div className="row"><span>Packaging Container Fee</span><span>+ ₹{printingOrder.packagingCharge}</span></div>}
            {printingOrder.deliveryFee > 0 && <div className="row"><span>Delivery Fee</span><span>+ ₹{printingOrder.deliveryFee}</span></div>}
            {printingOrder.discountAmount > 0 && <div className="row"><span>Discount ({printingOrder.discountCode})</span><span>- ₹{printingOrder.discountAmount}</span></div>}
            <div className="row"><span>GST ({settings.gst}%)</span><span>₹{Math.round(((printingOrder.subtotal || printingOrder.total) * settings.gst) / 100)}</span></div>
            <div className="row grand"><span>NET PAYABLE TOTAL</span><span>₹{printingOrder.netTotal || printingOrder.total}</span></div>
            <div className="row"><span>Payment Method</span><span>{printingOrder.paymentMethod || 'Cash'}</span></div>
          </div>
          <div className="receipt-footer">
            <p>Thank you! Visit Again</p>
          </div>
        </div>
      )}

      <style>{`
        .dashboard { min-height: 100vh; background: #F8F8F8; }
        .dash-header { background: white; padding: 20px 24px; position: sticky; top: 0; z-index: 100; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
        .dash-header .row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
        .btn-logout { background: #FEF2F2; color: #EF4444; border: 1px solid #FEE2E2; padding: 8px 14px; border-radius: 10px; font-weight: 700; display: flex; align-items: center; gap: 6px; cursor: pointer; }

        .dash-tabs { display: flex; overflow-x: auto; gap: 8px; padding-bottom: 5px; }
        .dash-tabs button { flex: 0 0 auto; display: flex; align-items: center; gap: 6px; padding: 10px 16px; border-radius: 12px; border: none; background: #F5F5F5; font-size: 0.8rem; font-weight: 700; color: #666; cursor: pointer; position: relative; }
        .dash-tabs button.active { background: #1A1208; color: white; }
        .tab-badge { background: #EF4444; color: white; border-radius: 50%; font-size: 0.65rem; width: 18px; height: 18px; display: flex; align-items: center; justify-content: center; }

        .dash-content { padding: 20px 24px; padding-bottom: 100px; }
        .order-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
        .order-card { background: white; border-radius: 18px; padding: 18px; border-left: 5px solid #DDD; box-shadow: 0 2px 10px rgba(0,0,0,0.03); display: flex; flex-direction: column; gap: 10px; }
        .order-card.pending { border-left-color: #EAB308; }
        .order-card.confirmed { border-left-color: #3B82F6; }
        .order-card.ready { border-left-color: #22C55E; }

        .card-top { display: flex; justify-content: space-between; align-items: center; }
        .table-tag { font-weight: 800; font-size: 0.95rem; color: #1E293B; }
        .status-badge { font-size: 0.7rem; font-weight: 800; padding: 3px 10px; border-radius: 50px; text-transform: uppercase; }
        .status-badge.pending { background: #FEF08A; color: #854D0E; }
        .status-badge.confirmed { background: #BFDBFE; color: #1E40AF; }
        .status-badge.ready { background: #BBF7D0; color: #166534; }

        .card-meta { display: flex; justify-content: space-between; font-size: 0.85rem; color: #64748B; font-weight: 600; }
        .net-amt { font-size: 1.1rem; color: #0F172A; }

        .cust-row-info { font-size: 0.8rem; color: #E8621A; background: #FFF7ED; padding: 6px 10px; border-radius: 8px; }

        .card-items { border-top: 1px solid #F5F5F5; padding-top: 10px; font-size: 0.85rem; color: #334155; display: flex; flex-direction: column; gap: 4px; }
        .pkg-fee-tag { font-size: 0.75rem; color: #C2410C; font-weight: 700; background: #FFF7ED; padding: 4px 8px; border-radius: 6px; width: max-content; }
        .discount-tag-row { font-size: 0.75rem; color: #16A34A; font-weight: 700; background: #DCFCE7; padding: 4px 8px; border-radius: 6px; width: max-content; }

        .card-btns { display: flex; gap: 6px; margin-top: 6px; }
        .card-btns button { flex: 1; padding: 8px; border: none; border-radius: 8px; font-weight: 700; font-size: 0.75rem; color: white; display: flex; align-items: center; justify-content: center; gap: 4px; cursor: pointer; }
        .btn-c { background: #3B82F6; }
        .btn-r { background: #22C55E; }
        .btn-wa-bill { background: #25D366; }
        .btn-p { background: #475569; }

        .print-only { display: none; }
        @media print {
          body * { visibility: hidden; }
          .print-only, .print-only * { visibility: visible; }
          .print-only { 
            display: block; 
            position: absolute; 
            left: 0; 
            top: 0; 
            width: 80mm; 
            padding: 10px;
            font-family: 'Courier New', Courier, monospace;
            font-size: 12px;
            color: black;
          }
          .receipt-header { text-align: center; }
          .receipt-table { width: 100%; border-collapse: collapse; margin: 10px 0; }
          .receipt-table th { text-align: left; border-bottom: 1px solid #000; }
          .receipt-table td { padding: 5px 0; }
          .receipt-total .row { display: flex; justify-content: space-between; margin-bottom: 4px; }
          .receipt-total .grand { font-weight: bold; border-top: 1px solid #000; padding-top: 5px; }
          .receipt-footer { text-align: center; margin-top: 20px; font-size: 10px; }
        }
      `}</style>
    </div>
  );
};

const MenuMgmt = ({ menu, setMenu }) => {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ id: "", name: "", price: "", category: "", veg: true, no: "" });
  const [newItemForm, setNewItemForm] = useState({ name: "", price: "", category: "Roti Varieties", veg: true, no: "" });

  const categories = ["Roti Varieties", "Chicken Gravy", "Egg Varieties", "Gravy", "Veg Varieties", "Veg Rice Varieties", "Non-Veg Rice Varieties", "Noodles", "Chicken 65 Varieties", "Other Non-Veg Varieties", "Veg 65 Varieties"];

  const handleAddNew = (e) => {
    e.preventDefault();
    const newItem = {
      ...newItemForm,
      id: Date.now().toString(),
      price: parseInt(newItemForm.price) || 0,
      icon: newItemForm.veg ? "🥦" : "🍗"
    };
    setMenu(prev => [...prev, newItem]);
    setNewItemForm({ name: "", price: "", category: "Roti Varieties", veg: true, no: "" });
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditForm({ ...item });
  };

  const saveEdit = (id) => {
    setMenu(prev => prev.map(i => String(i.id) === String(id) ? { ...editForm, price: parseInt(editForm.price) || 0 } : i));
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this menu item?")) return;
    setMenu(prev => prev.filter(i => String(i.id) !== String(id)));
  };

  return (
    <div className="menu-mgmt">
      <form onSubmit={handleAddNew} className="edit-box">
        <h3>Add New Menu Item</h3>
        <div style={{display: 'flex', gap: '10px'}}>
          <input placeholder="Name" value={newItemForm.name} onChange={e => setNewItemForm({...newItemForm, name: e.target.value})} required />
          <input style={{width: '80px'}} placeholder="No" value={newItemForm.no} onChange={e => setNewItemForm({...newItemForm, no: e.target.value})} required />
        </div>
        <div style={{display: 'flex', gap: '10px'}}>
          <input style={{flex: 1}} type="number" placeholder="Price" value={newItemForm.price} onChange={e => setNewItemForm({...newItemForm, price: e.target.value})} required />
          <select style={{flex: 1, padding: '12px', borderRadius: '10px', border: 'none', background: '#F5F5F5'}} value={newItemForm.category} onChange={e => setNewItemForm({...newItemForm, category: e.target.value})}>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <label style={{display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', padding: '5px 0'}}>
          <input type="checkbox" checked={newItemForm.veg} onChange={e => setNewItemForm({...newItemForm, veg: e.target.checked})} />
          Vegetarian Item
        </label>
        <button type="submit" className="btn-primary" style={{width: '100%', marginTop: '5px'}}>+ Add Menu Item</button>
      </form>

      <div className="list">
        {menu.map(i => {
          const isEditingThis = String(editingId) === String(i.id);
          
          if (isEditingThis) {
            return (
              <div key={i.id} className="row editing-row" style={{flexDirection: 'column', alignItems: 'stretch', gap: '10px', background: '#FFF9F5', border: '2px solid #E8621A', padding: '15px', borderRadius: '14px'}}>
                <div style={{fontWeight: '700', color: '#E8621A', fontSize: '0.9rem'}}>Editing #{i.no} {i.name}</div>
                <div style={{display: 'flex', gap: '8px'}}>
                  <input 
                    style={{flex: 2, padding: '8px 12px', borderRadius: '8px', border: '1px solid #CCC'}} 
                    placeholder="Name" 
                    value={editForm.name} 
                    onChange={e => setEditForm({ ...editForm, name: e.target.value })} 
                  />
                  <input 
                    style={{width: '70px', padding: '8px 12px', borderRadius: '8px', border: '1px solid #CCC'}} 
                    placeholder="No" 
                    value={editForm.no} 
                    onChange={e => setEditForm({ ...editForm, no: e.target.value })} 
                  />
                  <input 
                    style={{width: '90px', padding: '8px 12px', borderRadius: '8px', border: '1px solid #CCC'}} 
                    type="number" 
                    placeholder="Price" 
                    value={editForm.price} 
                    onChange={e => setEditForm({ ...editForm, price: e.target.value })} 
                  />
                </div>
                <div style={{display: 'flex', gap: '8px', alignItems: 'center'}}>
                  <select 
                    style={{flex: 1, padding: '8px 12px', borderRadius: '8px', border: '1px solid #CCC', background: 'white'}} 
                    value={editForm.category} 
                    onChange={e => setEditForm({ ...editForm, category: e.target.value })}
                  >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <label style={{display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.85rem', whiteSpace: 'nowrap'}}>
                    <input 
                      type="checkbox" 
                      checked={editForm.veg} 
                      onChange={e => setEditForm({ ...editForm, veg: e.target.checked })} 
                    />
                    Veg
                  </label>
                </div>
                <div style={{display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '5px'}}>
                  <button 
                    type="button"
                    onClick={() => saveEdit(i.id)} 
                    style={{padding: '8px 16px', background: '#2e7d32', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer'}}
                  >
                    Save Changes
                  </button>
                  <button 
                    type="button"
                    onClick={cancelEdit} 
                    style={{padding: '8px 16px', background: '#777', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer'}}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            );
          }

          return (
            <div key={i.id} className="row">
              <div style={{display: 'flex', flexDirection: 'column'}}>
                <strong>#{i.no} {i.name}</strong>
                <small style={{color: '#666'}}>{i.category} • ₹{i.price}</small>
              </div>
              <div className="acts">
                <button onClick={() => startEdit(i)} title="Edit item inline" style={{marginRight: '8px', padding: '6px 10px', background: '#E3F2FD', color: '#1976D2', border: 'none', borderRadius: '6px', cursor: 'pointer'}}><Edit2 size={16}/></button>
                <button onClick={() => handleDelete(i.id)} title="Delete item" style={{padding: '6px 10px', background: '#FFEBEE', color: '#D32F2F', border: 'none', borderRadius: '6px', cursor: 'pointer'}}><Trash2 size={16}/></button>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .edit-box { background: white; padding: 20px; border-radius: 20px; margin-bottom: 20px; display: flex; flex-direction: column; gap: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.03); }
        .edit-box input { background: #F5F5F5; border: none; padding: 12px; border-radius: 10px; font-family: inherit; }
        .list .row { display: flex; justify-content: space-between; align-items: center; background: white; padding: 12px; border-radius: 12px; margin-bottom: 8px; font-size: 0.9rem; border: 1px solid #F0F0F0; transition: all 0.2s; }
        .acts { display: flex; }
      `}</style>
    </div>
  );
};

const SettingsEditor = ({ settings, setSettings }) => {
  const save = () => {
    alert("Settings saved successfully!");
  };
  return (
    <div className="settings">
      <div className="edit-box">
        <h3>Shop Settings & QR Ordering Mode</h3>
        
        <label>Shop Name</label>
        <input value={settings.name} onChange={e => setSettings({...settings, name: e.target.value})} className="input-field" />
        
        <label>GST %</label>
        <input type="number" value={settings.gst} onChange={e => setSettings({...settings, gst: parseInt(e.target.value) || 0})} className="input-field" />
        
        <label>Default Packaging Container Fee (₹)</label>
        <input type="number" value={settings.packagingCharge || 15} onChange={e => setSettings({...settings, packagingCharge: parseInt(e.target.value) || 0})} className="input-field" />

        <label style={{marginTop: '10px', fontWeight: 'bold'}}>🛵 Online Delivery Fee & Policies (Swiggy / Zomato Style)</label>
        <div style={{display: 'flex', gap: '10px'}}>
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: '4px'}}>
            <label style={{fontSize: '0.8rem', color: '#666'}}>Base Delivery Fee (₹)</label>
            <input 
              type="number" 
              value={settings.deliveryFee ?? 30} 
              onChange={e => setSettings({...settings, deliveryFee: parseInt(e.target.value) || 0})} 
              className="input-field" 
            />
          </div>
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: '4px'}}>
            <label style={{fontSize: '0.8rem', color: '#666'}}>Free Delivery Above (₹)</label>
            <input 
              type="number" 
              value={settings.freeDeliveryAbove ?? 299} 
              onChange={e => setSettings({...settings, freeDeliveryAbove: parseInt(e.target.value) || 0})} 
              className="input-field" 
            />
          </div>
        </div>

        <label style={{marginTop: '10px', fontWeight: 'bold'}}>📱 QR Table Ordering Mode (Admin Mode)</label>
        <select 
          value={settings.orderingMode || 'SELF_ORDER'} 
          onChange={e => setSettings({...settings, orderingMode: e.target.value})}
          style={{padding: '12px', borderRadius: '10px', border: '1px solid #CCC', background: 'white', fontSize: '0.95rem'}}
        >
          <option value="SELF_ORDER">Menu + Self Ordering (Customers place order directly)</option>
          <option value="MENU_ONLY">Menu Only (Read-only menu, staff places order)</option>
        </select>

        <button onClick={save} className="btn-primary" style={{marginTop: '15px'}}>Update Shop Settings</button>
      </div>
    </div>
  );
};

export default App;
