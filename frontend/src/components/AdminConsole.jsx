const cleanTableNumber = (tbl) => {
  if (!tbl) return '';
  return String(tbl).replace(/^[T\s\-]+/, '').trim();
};

import React, { useState, useMemo, useEffect } from 'react';
import {
  Home as HomeIcon,
  ShoppingBag,
  Receipt,
  BarChart3,
  UtensilsCrossed,
  Package,
  Boxes,
  Users,
  Settings,
  LogOut,
  Plus,
  Search,
  Printer,
  Send,
  CheckCircle2,
  Clock,
  AlertTriangle,
  DollarSign,
  CreditCard,
  Wallet,
  ChevronRight,
  Calendar,
  X,
  Bike,
  Box,
  Table as TableIcon,
  QrCode,
  Bell,
  Tag as TagIcon,
  MessageSquare,
  TrendingUp,
  FileText,
  UserCheck,
  Truck,
  RotateCcw,
  Sparkles,
  Lock,
  Percent,
  ChefHat,
  Menu as MenuIcon,
  ChevronDown,
  Edit2,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Existing Sub-modules
import { DeliveryManagement } from './DeliveryManagement';
import { TakeawayManagement } from './TakeawayManagement';
import { LiveTableOverview } from './LiveTableOverview';
import { QRTableGenerator } from './QRTableGenerator';
import { CustomerAssistance } from './CustomerAssistance';
import { CustomerCRM } from './CustomerCRM';
import { CustomerCommunication } from './CustomerCommunication';
import { OffersEngine } from './OffersEngine';
import { ReportsAnalytics } from './ReportsAnalytics';
import { ExpenseTracker } from './ExpenseTracker';

export const AdminConsole = ({
  orders = [],
  setOrders,
  menu = [],
  setMenu,
  settings = {},
  setSettings,
  customers = [],
  setCustomers,
  offers = [],
  setOffers,
  expenses = [],
  setExpenses,
  tableRequests = [],
  setTableRequests,
  onLogout,
  onSelectTableForOrder,
  onSwitchRole,
  adminTargetTab
}) => {
  // 5 MAIN DOWNBAR TABS:
  // 'home'    => 01. Dashboard, 14. Notifications, 16. Account
  // 'order'   => 02. Order Management, 03. Table Management
  // 'billing' => 04. Billing Management, 05. Payment Management
  // 'report'  => 10. Reports & Analytics, 11. Expense Management, 12. Daily Closing
  // 'menu'    => 06. Menu Management, 07. Inventory, 08. Purchase, 09. Staff, 13. CRM, 15. Settings
  const [activeDownTab, setActiveDownTab] = useState('order');

  // Sub-navigation state per Downbar Category
  const [orderSubTab, setOrderSubTab] = useState('all-orders'); // 'all-orders', 'delivery', 'takeaway', 'tables', 'qr', 'assistance'
  const [orderStageFilter, setOrderStageFilter] = useState('ALL'); // 'ALL', 'Pending', 'Confirmed', 'Kitchen', 'Ready', 'Served', 'Billed', 'Cancelled'
  const [justSentAlert, setJustSentAlert] = useState(null);

  useEffect(() => {
    if (adminTargetTab && adminTargetTab.tab) {
      setActiveDownTab(adminTargetTab.tab);
      if (adminTargetTab.subTab) {
        setOrderSubTab(adminTargetTab.subTab);
      }
      setOrderStageFilter('ALL');
      if (adminTargetTab.newOrderId) {
        setJustSentAlert(`🚀 Order #${adminTargetTab.newOrderId} received and sent to Admin Orders page!`);
        const timer = setTimeout(() => setJustSentAlert(null), 6000);
        return () => clearTimeout(timer);
      }
    }
  }, [adminTargetTab]);
  const [billingSubTab, setBillingSubTab] = useState('bills'); // 'bills', 'create-bill', 'payments'
  const [reportSubTab, setReportSubTab] = useState('reports'); // 'reports', 'expenses', 'daily-closing'
  const [menuSubTab, setMenuSubTab] = useState('menu-items'); // 'menu-items', 'inventory', 'purchase', 'staff', 'crm', 'settings'

  // Search queries
  const [orderSearch, setOrderSearch] = useState('');
  const [menuSearch, setMenuSearch] = useState('');

  // Live Menu Price Editor state (synced across all pages)
  const [priceDrafts, setPriceDrafts] = useState({});
  const [priceCategoryFilter, setPriceCategoryFilter] = useState('ALL');
  const [priceSearch, setPriceSearch] = useState('');
  const [priceSavedBanner, setPriceSavedBanner] = useState(null);
  const [recentlyUpdatedIds, setRecentlyUpdatedIds] = useState({});

  const priceCategories = useMemo(() => {
    return ['ALL', ...new Set(menu.map(m => m.category).filter(Boolean))];
  }, [menu]);

  const handleUpdateMenuPrice = (item, rawPrice) => {
    const parsedPrice = Math.max(1, Math.round(Number(rawPrice)));
    if (Number.isNaN(parsedPrice)) {
      alert('Please enter a valid price!');
      return;
    }
    setMenu(prev => prev.map(m => String(m.id) === String(item.id) ? { ...m, price: parsedPrice } : m));
    setPriceDrafts(prev => {
      const next = { ...prev };
      delete next[item.id];
      return next;
    });
    setRecentlyUpdatedIds(prev => ({ ...prev, [item.id]: true }));
    setPriceSavedBanner(`✅ Updated "${item.name}" to ₹${parsedPrice} — reflected across all pages!`);
    setTimeout(() => {
      setRecentlyUpdatedIds(prev => {
        const next = { ...prev };
        delete next[item.id];
        return next;
      });
    }, 2500);
    setTimeout(() => setPriceSavedBanner(null), 4000);
  };

  const handleSaveAllMenuPrices = () => {
    const entries = Object.entries(priceDrafts).filter(([id, val]) => {
      const orig = menu.find(m => String(m.id) === String(id));
      const num = Math.round(Number(val));
      return orig && !Number.isNaN(num) && num >= 1 && num !== orig.price;
    });
    if (entries.length === 0) return;

    const updatesMap = Object.fromEntries(entries.map(([id, val]) => [String(id), Math.max(1, Math.round(Number(val)))]));
    setMenu(prev => prev.map(m => updatesMap[String(m.id)] !== undefined ? { ...m, price: updatesMap[String(m.id)] } : m));
    setPriceDrafts({});
    const updatedFlagMap = Object.fromEntries(entries.map(([id]) => [id, true]));
    setRecentlyUpdatedIds(updatedFlagMap);
    setPriceSavedBanner(`✅ Saved ${entries.length} menu price${entries.length > 1 ? 's' : ''} — reflected across all pages!`);
    setTimeout(() => setRecentlyUpdatedIds({}), 2500);
    setTimeout(() => setPriceSavedBanner(null), 4000);
  };

  // 🧭 Slide-in 16-Module ERP Sidebar State
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [sidebarSearch, setSidebarSearch] = useState('');
  const [expandedSidebarModule, setExpandedSidebarModule] = useState(null);

  // Thermal Printing
  const [printingOrder, setPrintingOrder] = useState(null);

  // Quick Bill Generator state (04. Billing Management)
  const [billTableNo, setBillTableNo] = useState('1');
  const [billCustomerName, setBillCustomerName] = useState('');
  const [billCustomerMobile, setBillCustomerMobile] = useState('');
  const [billItems, setBillItems] = useState({}); // itemId => qty
  const [billDiscount, setBillDiscount] = useState(0);
  const [billPayMethod, setBillPayMethod] = useState('Cash');

  // Inventory Management state (07. Inventory)
  const [inventoryList, setInventoryList] = useState(() => {
    const saved = localStorage.getItem('vrs_inventory');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      { id: 'INV-1', name: 'Basmati Biryani Rice', category: 'Grains', stock: 45, unit: 'kg', minThreshold: 20, costPrice: 95 },
      { id: 'INV-2', name: 'Sharbati Wheat Flour (Atta)', category: 'Flour', stock: 60, unit: 'kg', minThreshold: 25, costPrice: 42 },
      { id: 'INV-3', name: 'Farm Fresh Chicken', category: 'Poultry', stock: 18, unit: 'kg', minThreshold: 15, costPrice: 190 },
      { id: 'INV-4', name: 'Malai Paneer', category: 'Dairy', stock: 8, unit: 'kg', minThreshold: 10, costPrice: 340 },
      { id: 'INV-5', name: 'Desi Pure Ghee', category: 'Dairy', stock: 12, unit: 'litres', minThreshold: 5, costPrice: 620 },
      { id: 'INV-6', name: 'Refined Sunflower Oil', category: 'Oils', stock: 35, unit: 'litres', minThreshold: 15, costPrice: 135 },
      { id: 'INV-7', name: 'Commercial LPG Cylinder', category: 'Fuel', stock: 3, unit: 'cylinders', minThreshold: 2, costPrice: 1850 },
      { id: 'INV-8', name: 'Hand-Ground Garam Masala', category: 'Spices', stock: 6, unit: 'kg', minThreshold: 3, costPrice: 480 },
      { id: 'INV-9', name: 'Fresh Tomatoes', category: 'Vegetables', stock: 14, unit: 'kg', minThreshold: 10, costPrice: 35 },
      { id: 'INV-10', name: 'Red Onions', category: 'Vegetables', stock: 30, unit: 'kg', minThreshold: 15, costPrice: 28 }
    ];
  });

  // Purchase Management state (08. Purchase)
  const [purchaseList, setPurchaseList] = useState(() => {
    const saved = localStorage.getItem('vrs_purchases');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      { id: 'PO-881', supplier: 'Demo Poultry Traders', date: new Date().toISOString().split('T')[0], amount: 5700, status: 'Paid', items: '30kg Farm Chicken' },
      { id: 'PO-882', supplier: 'Demo Dairy Farm', date: new Date().toISOString().split('T')[0], amount: 4800, status: 'Paid', items: '15kg Paneer, 5L Ghee' },
      { id: 'PO-883', supplier: 'Demo Veg Mandi', date: new Date().toISOString().split('T')[0], amount: 2450, status: 'Pending', items: 'Tomatoes, Onions, Ginger' }
    ];
  });

  // Staff Management state (09. Staff & Salary)
  const [staffSubTab, setStaffSubTab] = useState('members'); // 'members', 'salary'
  const [staffList, setStaffList] = useState(() => {
    const saved = localStorage.getItem('vrs_staff');
    if (saved) {
      try { 
        const parsed = JSON.parse(saved);
        if (parsed.length > 0 && parsed[0].salary !== undefined) return parsed;
      } catch (e) {}
    }
    return [
      { id: 'STF-1', name: 'Demo Admin', role: 'Admin', phone: '9000000000', shift: 'Full Day', tables: 'All Tables', status: 'Active', salary: 35000, salaryStatus: 'Paid', advancePaid: 0, salaryPaidDate: '2026-11-01' },
      { id: 'STF-2', name: 'Demo Chef', role: 'Head Chef', phone: '9000000001', shift: 'Morning & Evening', tables: 'Tandoor & Gravy', status: 'Active', salary: 28000, salaryStatus: 'Paid', advancePaid: 1000, salaryPaidDate: '2026-11-01' },
      { id: 'STF-3', name: 'Demo Waiter 1', role: 'Senior Waiter', phone: '9000000002', shift: 'Lunch & Dinner', tables: 'T-1 to T-6', status: 'Active', salary: 16000, salaryStatus: 'Pending', advancePaid: 1500, salaryPaidDate: '' },
      { id: 'STF-4', name: 'Demo Waiter 2', role: 'Waiter', phone: '9000000003', shift: 'Dinner Shift', tables: 'T-7 to T-14', status: 'Active', salary: 14000, salaryStatus: 'Pending', advancePaid: 500, salaryPaidDate: '' },
      { id: 'STF-5', name: 'Demo Rider', role: 'Delivery Partner', phone: '9000000004', shift: 'On Call', tables: 'Online Deliveries', status: 'Active', salary: 15000, salaryStatus: 'Paid', advancePaid: 0, salaryPaidDate: '2026-11-02' }
    ];
  });

  // Daily Closing state (12. Daily Closing)
  const [openingCash, setOpeningCash] = useState(() => {
    return Number(localStorage.getItem('vrs_opening_cash') || 3000);
  });
  const [isDayClosed, setIsDayClosed] = useState(false);

  // Sync inventory, purchases, staff to localStorage
  useEffect(() => {
    localStorage.setItem('vrs_inventory', JSON.stringify(inventoryList));
  }, [inventoryList]);

  useEffect(() => {
    localStorage.setItem('vrs_purchases', JSON.stringify(purchaseList));
  }, [purchaseList]);

  useEffect(() => {
    localStorage.setItem('vrs_staff', JSON.stringify(staffList));
  }, [staffList]);

  // Order status actions
  const updateStatus = (id, status) => {
    const isBilledStatus = status === 'Billed' || status === 'Paid' || status === 'Closed';
    const isPrepStatus = status === 'Preparing' || status === 'Kitchen';
    const isReadyStatus = status === 'Ready';
    const nowIso = new Date().toISOString();
    setOrders(prev => prev.map(o => {
      if (o.id !== id) return o;
      const takeawayUpdate = isBilledStatus
        ? 'Billed'
        : (isPrepStatus ? 'Kitchen' : (isReadyStatus ? 'Ready' : o.takeawayStatus));
      const deliveryUpdate = o.orderType === 'Delivery' && isPrepStatus && !o.deliveryPartner
        ? 'Kitchen'
        : o.deliveryStatus;
      return {
        ...o,
        status,
        ...(takeawayUpdate ? { takeawayStatus: takeawayUpdate } : {}),
        ...(deliveryUpdate ? { deliveryStatus: deliveryUpdate } : {}),
        ...(isBilledStatus ? {
          isBilled: true,
          isClosed: true,
          paymentStatus: 'Paid',
          billedAt: nowIso
        } : {})
      };
    }));

    try {
      fetch(`/api/orders/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          ...(isPrepStatus ? { takeawayStatus: 'Kitchen' } : {}),
          ...(isReadyStatus ? { takeawayStatus: 'Ready' } : {}),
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

  // Thermal printing handler
  const handlePrint = (order) => {
    setPrintingOrder(order);
    setTimeout(() => {
      window.print();
      updateStatus(order.id, 'Billed');
    }, 500);
  };

  // Bill order handler (Stores in Billing Page)
  const handleBillOrder = (order) => {
    const nowIso = new Date().toISOString();
    const updatedOrder = {
      ...order,
      status: 'Billed',
      takeawayStatus: 'Billed',
      isBilled: true,
      isClosed: true,
      paymentStatus: 'Paid',
      billedAt: nowIso
    };

    setOrders(prev => prev.map(o => o.id === order.id ? updatedOrder : o));

    try {
      fetch(`/api/orders/${order.id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          status: 'Billed', 
          paymentStatus: 'Paid',
          isBilled: true,
          isClosed: true,
          takeawayStatus: 'Billed',
          billedAt: nowIso
        })
      }).catch(() => {});
    } catch (e) {}

    alert(`✅ Order #${order.id} Billed Successfully!\nAmount: ₹${order.netTotal || order.total}\nIt is now saved in the Billing Page.`);
  };

  // WhatsApp Bill Dispatch
  const sendWhatsAppBill = (order) => {
    const mob = order.customerMobile || "9000000000";
    const cleanMob = mob.replace(/\D/g, '');
    const formattedMob = cleanMob.length === 10 ? `91${cleanMob}` : cleanMob;

    const itemsStr = order.items.map(i => `${i.quantity}x ${i.name} = ₹${i.price * i.quantity}`).join('\n');
    const msg = `🧾 *${settings.name} - Digital Receipt*\nOrder: #${order.id} | ${order.tokenNumber ? `TOKEN #${order.tokenNumber}` : `Table: ${order.tableNumber}`}\nDate: ${new Date().toLocaleString()}\n\nItems:\n${itemsStr}\n--------------------\nSubtotal: ₹${order.subtotal || order.total}\n${order.packagingCharge > 0 ? `Packaging Container Fee: +₹${order.packagingCharge}\n` : ''}${order.deliveryFee > 0 ? `Delivery Fee: +₹${order.deliveryFee}\n` : ''}GST (${settings.gst}%): ₹${Math.round(((order.subtotal || order.total) * settings.gst)/100)}\nDiscount: ₹${order.discountAmount || 0}\n*TOTAL PAYABLE: ₹${order.netTotal || order.total}*\nPayment Method: ${order.paymentMethod || 'Cash'}\n--------------------\nThank you for dining with us! 🙏`;

    const url = `https://wa.me/${formattedMob}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  // Pay Staff Salary handler
  const handlePaySalary = (stf) => {
    const netAmount = (stf.salary || 15000) - (stf.advancePaid || 0);
    const nowIso = new Date().toISOString();

    setStaffList(prev => prev.map(s => s.id === stf.id ? { 
      ...s, 
      salaryStatus: 'Paid', 
      salaryPaidDate: nowIso 
    } : s));

    if (setExpenses) {
      const newExp = {
        id: `EXP-${Date.now()}`,
        title: `Staff Salary - ${stf.name} (${stf.role})`,
        amount: netAmount,
        category: 'Staff Salary',
        paidTo: stf.name,
        paymentMode: 'Cash',
        date: new Date().toISOString().split('T')[0],
        timestamp: nowIso
      };
      setExpenses(prev => [newExp, ...prev]);
    }

    alert(`✅ Salary Payment Success!\nPaid ₹${netAmount.toLocaleString('en-IN')} to ${stf.name} (${stf.role}).\nRecorded under Staff Payroll and 11. Expense Management.`);
  };

  // Filtered orders list by search & stage
  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      if (orderSearch) {
        const q = orderSearch.toLowerCase();
        const matchId = String(o.id || '').toLowerCase().includes(q);
        const matchTbl = String(o.tableNumber || '').toLowerCase().includes(q);
        const matchToken = String(o.tokenNumber || '').toLowerCase().includes(q);
        const matchCust = String(o.customerName || '').toLowerCase().includes(q) || String(o.customerMobile || '').includes(q);
        if (!matchId && !matchTbl && !matchToken && !matchCust) return false;
      }

      if (orderStageFilter !== 'ALL') {
        const curr = o.status || 'Pending';
        if (orderStageFilter === 'Pending' && curr !== 'Pending') return false;
        if (orderStageFilter === 'Confirmed' && curr !== 'Confirmed') return false;
        if (orderStageFilter === 'Kitchen' && curr !== 'Kitchen' && curr !== 'Preparing') return false;
        if (orderStageFilter === 'Ready' && curr !== 'Ready') return false;
        if (orderStageFilter === 'Served' && curr !== 'Served') return false;
        if (orderStageFilter === 'Billed' && curr !== 'Billed') return false;
        if (orderStageFilter === 'Cancelled' && curr !== 'Cancelled') return false;
      }
      return true;
    });
  }, [orders, orderSearch, orderStageFilter]);

  // Orders count metrics
  const activeOrdersCount = orders.filter(o => o.status !== 'Billed' && o.status !== 'Cancelled').length;
  const pendingRequestsCount = tableRequests.filter(r => r.status !== 'Resolved').length;
  const activeDeliveryCount = orders.filter(o => o.orderType === 'Delivery' && o.deliveryStatus !== 'Delivered' && o.status !== 'Billed').length;
  const lowStockCount = inventoryList.filter(i => i.stock <= i.minThreshold).length;

  // Daily Sales & Revenue Breakdown
  const totalSalesToday = useMemo(() => {
    return orders.reduce((sum, o) => sum + (o.netTotal || o.total || 0), 0);
  }, [orders]);

  const cashSalesToday = useMemo(() => {
    return orders
      .filter(o => (o.paymentMethod || '').toLowerCase() === 'cash' || !o.paymentMethod)
      .reduce((sum, o) => sum + (o.netTotal || o.total || 0), 0);
  }, [orders]);

  const upiSalesToday = useMemo(() => {
    return orders
      .filter(o => (o.paymentMethod || '').toLowerCase() === 'upi')
      .reduce((sum, o) => sum + (o.netTotal || o.total || 0), 0);
  }, [orders]);

  const cardSalesToday = useMemo(() => {
    return orders
      .filter(o => (o.paymentMethod || '').toLowerCase() === 'card')
      .reduce((sum, o) => sum + (o.netTotal || o.total || 0), 0);
  }, [orders]);

  const totalExpensesToday = useMemo(() => {
    return expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  }, [expenses]);

  const netClosingCashToday = openingCash + cashSalesToday - totalExpensesToday;

  // Quick Bill calculations
  const billSubtotal = useMemo(() => {
    return Object.entries(billItems).reduce((sum, [id, qty]) => {
      const item = menu.find(m => String(m.id) === String(id));
      return sum + (item ? item.price * qty : 0);
    }, 0);
  }, [billItems, menu]);

  const billGst = Math.round((billSubtotal * (settings.gst || 5)) / 100);
  const billNetTotal = Math.max(0, billSubtotal + billGst - Number(billDiscount || 0));

  const handleCreateQuickBill = () => {
    const itemsArr = Object.entries(billItems).map(([id, qty]) => {
      const item = menu.find(m => String(m.id) === String(id));
      return item ? { ...item, quantity: qty } : null;
    }).filter(Boolean);

    if (itemsArr.length === 0) {
      alert("Please add at least one item to generate bill!");
      return;
    }

    const newBillOrder = {
      id: "BILL-" + Math.floor(1000 + Math.random() * 9000),
      tableNumber: billTableNo,
      tokenNumber: "POS-" + Math.floor(100 + Math.random() * 900),
      orderType: "Dine-in",
      items: itemsArr,
      subtotal: billSubtotal,
      total: billSubtotal,
      discountAmount: Number(billDiscount || 0),
      netTotal: billNetTotal,
      customerName: billCustomerName.trim() || `Table ${billTableNo} Guest`,
      customerMobile: billCustomerMobile.trim() || "9000000000",
      paymentMethod: billPayMethod,
      paymentStatus: 'Paid',
      status: 'Billed',
      timestamp: new Date().toISOString()
    };

    setOrders([newBillOrder, ...orders]);
    setBillItems({});
    setBillDiscount(0);
    setBillCustomerName('');
    setBillCustomerMobile('');
    handlePrint(newBillOrder);
  };

  // 🧭 All 16 ERP Modules with sub-navigation routes
  const erpModules = useMemo(() => [
    {
      id: '01',
      name: '01. Dashboard',
      icon: HomeIcon,
      isActive: activeDownTab === 'home',
      subItems: ['Overview', 'Sales Summary', 'Recent Activities'],
      action: () => {
        setActiveDownTab('home');
        setIsSidebarOpen(false);
      }
    },
    {
      id: '02',
      name: '02. Orders',
      icon: ShoppingBag,
      badge: activeOrdersCount > 0 ? activeOrdersCount : null,
      badgeType: 'primary',
      isActive: activeDownTab === 'order' && (orderSubTab === 'all-orders' || orderSubTab === 'delivery' || orderSubTab === 'takeaway'),
      subItems: ['All Orders', 'New Orders', 'Confirmed Orders', 'Preparing Orders', 'Ready Orders', 'Served Orders', 'Cancelled Orders', 'Order History'],
      action: (sub) => {
        setActiveDownTab('order');
        setOrderSubTab('all-orders');
        if (sub === 'Order History' || sub === 'Served Orders') setOrderStageFilter('Served');
        else if (sub === 'New Orders') setOrderStageFilter('Pending');
        else if (sub === 'Preparing Orders') setOrderStageFilter('Kitchen');
        else if (sub === 'Ready Orders') setOrderStageFilter('Ready');
        else if (sub === 'Cancelled Orders') setOrderStageFilter('Cancelled');
        else setOrderStageFilter('ALL');
        setIsSidebarOpen(false);
      }
    },
    {
      id: '03',
      name: '03. Tables',
      icon: TableIcon,
      isActive: activeDownTab === 'order' && orderSubTab === 'tables',
      subItems: ['All Tables', 'Available Tables', 'Occupied Tables', 'Reserved Tables', 'Table Layout', 'Table Transfer'],
      action: () => {
        setActiveDownTab('order');
        setOrderSubTab('tables');
        setIsSidebarOpen(false);
      }
    },
    {
      id: '04',
      name: '04. Billing',
      icon: Receipt,
      isActive: activeDownTab === 'billing' && (billingSubTab === 'bills' || billingSubTab === 'create-bill'),
      subItems: ['Create New Bill', 'Pending Bills', 'Paid Bills', 'Invoice History', 'Cancelled Bills', 'Refund Management'],
      action: (sub) => {
        setActiveDownTab('billing');
        if (sub === 'Create New Bill') setBillingSubTab('create-bill');
        else setBillingSubTab('bills');
        setIsSidebarOpen(false);
      }
    },
    {
      id: '05',
      name: '05. Payments',
      icon: DollarSign,
      isActive: activeDownTab === 'billing' && billingSubTab === 'payments',
      subItems: ['All Payments', 'Cash Payments', 'UPI Payments', 'Card Payments', 'Split Payments', 'Payment History'],
      action: () => {
        setActiveDownTab('billing');
        setBillingSubTab('payments');
        setIsSidebarOpen(false);
      }
    },
    {
      id: '06',
      name: '06. Menu Items',
      icon: UtensilsCrossed,
      badge: menu.length,
      badgeType: 'primary',
      isActive: activeDownTab === 'edit-price' || (activeDownTab === 'menu' && menuSubTab === 'menu-items'),
      subItems: ['All Menu Items', 'Add New Item', 'Categories', 'Item Variants', 'Item Availability', 'Pricing Management'],
      action: (sub) => {
        if (sub === 'Pricing Management') {
          setActiveDownTab('edit-price');
        } else {
          setActiveDownTab('menu');
          setMenuSubTab('menu-items');
        }
        setIsSidebarOpen(false);
      }
    },
    {
      id: '07',
      name: '07. Inventory',
      icon: Boxes,
      badge: lowStockCount > 0 ? `${lowStockCount} Low` : null,
      badgeType: 'warning',
      isActive: activeDownTab === 'menu' && menuSubTab === 'inventory',
      subItems: ['Stock Overview', 'Stock In', 'Stock Out', 'Low Stock', 'Stock Adjustment', 'Stock History'],
      action: () => {
        setActiveDownTab('menu');
        setMenuSubTab('inventory');
        setIsSidebarOpen(false);
      }
    },
    {
      id: '08',
      name: '08. Purchases',
      icon: Truck,
      isActive: activeDownTab === 'menu' && menuSubTab === 'purchase',
      subItems: ['Purchase Orders', 'New Purchase', 'Purchase History', 'Suppliers', 'Purchase Returns'],
      action: () => {
        setActiveDownTab('menu');
        setMenuSubTab('purchase');
        setIsSidebarOpen(false);
      }
    },
    {
      id: '09',
      name: '09. Staff & Salary',
      icon: Users,
      badge: staffList.length,
      badgeType: 'primary',
      isActive: activeDownTab === 'menu' && menuSubTab === 'staff',
      subItems: ['All Staff', 'Staff Salary & Payroll', 'Pay Salary', 'Staff Attendance', 'Shift Management', 'Waiter Table Assignment'],
      action: (sub) => {
        setActiveDownTab('menu');
        setMenuSubTab('staff');
        if (sub === 'Staff Salary & Payroll' || sub === 'Pay Salary') {
          setStaffSubTab('salary');
        } else {
          setStaffSubTab('members');
        }
        setIsSidebarOpen(false);
      }
    },
    {
      id: '10',
      name: '10. Reports',
      icon: BarChart3,
      isActive: activeDownTab === 'report' && reportSubTab === 'reports',
      subItems: ['Daily Sales Report', 'Weekly Sales Report', 'Monthly Sales Report', 'Item-wise Sales', 'Category-wise Sales', 'Waiter-wise Sales', 'Payment Reports', 'GST Reports'],
      action: () => {
        setActiveDownTab('report');
        setReportSubTab('reports');
        setIsSidebarOpen(false);
      }
    },
    {
      id: '11',
      name: '11. Expenses',
      icon: TrendingUp,
      isActive: activeDownTab === 'report' && reportSubTab === 'expenses',
      subItems: ['All Expenses', 'Add Expense', 'Expense Categories', 'Expense History'],
      action: () => {
        setActiveDownTab('report');
        setReportSubTab('expenses');
        setIsSidebarOpen(false);
      }
    },
    {
      id: '12',
      name: '12. Day Closing',
      icon: Lock,
      isActive: activeDownTab === 'report' && reportSubTab === 'daily-closing',
      subItems: ['Opening Cash', 'Cash Collection', 'UPI Collection', 'Card Collection', 'Expenses Summary', 'Closing Balance', 'Closing Report'],
      action: () => {
        setActiveDownTab('report');
        setReportSubTab('daily-closing');
        setIsSidebarOpen(false);
      }
    },
    {
      id: '13',
      name: '13. Customers',
      icon: MessageSquare,
      badge: customers.length,
      badgeType: 'primary',
      isActive: activeDownTab === 'menu' && menuSubTab === 'crm',
      subItems: ['All Customers', 'Customer History', 'Customer Details', 'Customer Feedback'],
      action: () => {
        setActiveDownTab('menu');
        setMenuSubTab('crm');
        setIsSidebarOpen(false);
      }
    },
    {
      id: '14',
      name: '14. Notifications',
      icon: Bell,
      badge: (pendingRequestsCount + lowStockCount) > 0 ? (pendingRequestsCount + lowStockCount) : null,
      badgeType: 'warning',
      isActive: activeDownTab === 'menu' && menuSubTab === 'notifications',
      subItems: ['New Order Alerts', 'Payment Alerts', 'Stock Alerts', 'System Notifications'],
      action: () => {
        setActiveDownTab('menu');
        setMenuSubTab('notifications');
        setIsSidebarOpen(false);
      }
    },
    {
      id: '15',
      name: '15. Settings',
      icon: Settings,
      isActive: activeDownTab === 'menu' && menuSubTab === 'settings',
      subItems: ['Hotel Profile', 'GST & Tax Settings', 'Invoice Settings', 'Printer Settings', 'Payment Settings', 'User Roles & Permissions', 'Backup & Restore', 'General Settings'],
      action: () => {
        setActiveDownTab('menu');
        setMenuSubTab('settings');
        setIsSidebarOpen(false);
      }
    },
    {
      id: '16',
      name: '16. Account',
      icon: UserCheck,
      isActive: activeDownTab === 'menu' && menuSubTab === 'account',
      subItems: ['My Profile', 'Change Password', 'Logout'],
      action: (sub) => {
        if (sub === 'Logout' && onLogout) {
          onLogout();
        } else {
          setActiveDownTab('menu');
          setMenuSubTab('account');
        }
        setIsSidebarOpen(false);
      }
    }
  ], [
    activeDownTab, orderSubTab, billingSubTab, reportSubTab, menuSubTab, 
    activeOrdersCount, lowStockCount, staffList.length, customers.length, 
    pendingRequestsCount, activeDeliveryCount, menu.length, onLogout
  ]);

  const filteredModules = useMemo(() => {
    if (!sidebarSearch.trim()) return erpModules;
    const q = sidebarSearch.toLowerCase();
    return erpModules.filter(m => 
      m.name.toLowerCase().includes(q) || 
      m.subItems?.some(s => s.toLowerCase().includes(q))
    );
  }, [erpModules, sidebarSearch]);

  const sidebarInnerContent = (
    <>
      {/* Sidebar Header */}
      <div className="asd-header">
        <div className="asd-brand-info">
          <div className="asd-logo-bubble">
            <UtensilsCrossed size={18} color="#FFFFFF" />
          </div>
          <div>
            <h3 className="asd-title">{settings.name || "ABC Restaurant"}</h3>
            <span className="asd-subcount">All 16 Modules</span>
          </div>
        </div>

        <button 
          type="button"
          className="asd-close-btn"
          onClick={() => setIsSidebarOpen(false)}
          title="Close Sidebar"
        >
          <X size={17} />
        </button>
      </div>

      {/* Search Box inside Sidebar */}
      <div className="asd-search-box">
        <Search size={15} color="#94A3B8" />
        <input 
          type="text" 
          placeholder="Search pages..."
          value={sidebarSearch}
          onChange={e => setSidebarSearch(e.target.value)}
        />
        {sidebarSearch && (
          <button type="button" className="asd-clear-search" onClick={() => setSidebarSearch('')}>
            <X size={14} />
          </button>
        )}
      </div>

      {/* Quick Jump Shortcuts (Single 4-Col Row) */}
      <div className="asd-quick-shortcuts">
        <button 
          type="button"
          className="asd-qs-btn salary"
          onClick={() => {
            setActiveDownTab('menu');
            setMenuSubTab('staff');
            setStaffSubTab('salary');
            setIsSidebarOpen(false);
          }}
        >
          <DollarSign size={12} />
          <span>Salary</span>
        </button>
        <button 
          type="button"
          className="asd-qs-btn"
          onClick={() => {
            setActiveDownTab('order');
            setOrderSubTab('all-orders');
            setIsSidebarOpen(false);
          }}
        >
          <ShoppingBag size={12} />
          <span>Orders</span>
        </button>
        <button 
          type="button"
          className="asd-qs-btn"
          onClick={() => {
            setActiveDownTab('billing');
            setBillingSubTab('bills');
            setIsSidebarOpen(false);
          }}
        >
          <Receipt size={12} />
          <span>Bills</span>
        </button>
        <button 
          type="button"
          className="asd-qs-btn"
          onClick={() => {
            setActiveDownTab('menu');
            setMenuSubTab('menu-items');
            setIsSidebarOpen(false);
          }}
        >
          <UtensilsCrossed size={12} />
          <span>Menu</span>
        </button>
      </div>

      {/* Modules List */}
      <div className="asd-modules-list">
        {filteredModules.map(mod => {
          const Icon = mod.icon;
          const isExpanded = expandedSidebarModule === mod.id;
          return (
            <div key={mod.id} className="asd-module-group">
              <div 
                className={`asd-module-row ${mod.isActive ? 'active' : ''}`}
                onClick={() => {
                  if (mod.subItems && mod.subItems.length > 0 && !sidebarSearch) {
                    setExpandedSidebarModule(prev => prev === mod.id ? null : mod.id);
                  }
                  mod.action();
                }}
              >
                <div className="asd-mr-left">
                  <div className="asd-module-icon-wrap">
                    <Icon size={16} />
                  </div>
                  <div className="asd-module-text">
                    <strong className="asd-module-name">{mod.name}</strong>
                  </div>
                </div>

                <div className="asd-mr-right">
                  {mod.badge && (
                    <span className={`asd-pill-badge ${mod.badgeType || 'primary'}`}>
                      {mod.badge}
                    </span>
                  )}
                  <button 
                    type="button"
                    className="asd-expand-toggle-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedSidebarModule(prev => prev === mod.id ? null : mod.id);
                    }}
                  >
                    <ChevronRight 
                      size={15} 
                      className={`asd-chevron ${isExpanded || sidebarSearch ? 'rotated' : ''}`} 
                    />
                  </button>
                </div>
              </div>

              {/* Sub-items dropdown */}
              <AnimatePresence>
                {(isExpanded || (sidebarSearch && mod.subItems?.some(s => s.toLowerCase().includes(sidebarSearch.toLowerCase())))) && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="asd-subitems-tray"
                  >
                    {mod.subItems?.map((sub, sIdx) => (
                      <button 
                        key={sIdx}
                        className="asd-subitem-link"
                        onClick={() => mod.action(sub)}
                      >
                        <span className="asd-sub-bullet">•</span>
                        <span>{sub}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Sidebar Footer */}
      <div className="asd-footer">
        <div className="asd-user-badge">
          <div className="asd-user-dot" />
          <span>Admin Online</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {onSwitchRole && (
            <button
              type="button"
              className="asd-footer-kitchen"
              onClick={() => { setIsSidebarOpen(false); onSwitchRole('kitchen'); }}
            >
              <ChefHat size={14} />
              <span>Kitchen</span>
            </button>
          )}
          <button className="asd-footer-logout" onClick={() => { setIsSidebarOpen(false); if (onLogout) onLogout(); }}>
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );

  return (
    <div className="admin-console-layout">
      {/* ========================================================= */}
      {/* 🧭 SLIDE-IN ERP MODULES SIDEBAR DRAWER (16 MODULES - Mobile) */}
      {/* ========================================================= */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            className="admin-sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsSidebarOpen(false)}
          >
            <motion.aside 
              className="admin-sidebar-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 260 }}
              onClick={e => e.stopPropagation()}
            >
              {sidebarInnerContent}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================= */}
      {/* 🔝 TOP HEADER BAR */}
      {/* ========================================================= */}
      <header className="admin-top-bar">
        <div className="atb-left">
          <button 
            type="button"
            className="atb-sidebar-toggle-btn"
            onClick={() => setIsSidebarOpen(true)}
            title="Open ERP Navigation Sidebar"
            aria-label="Open ERP Navigation Sidebar"
          >
            <MenuIcon size={18} />
          </button>
          <div className="dhaba-logo-icon">
            <UtensilsCrossed size={18} color="#EA580C" />
          </div>
          <div className="atb-brand-text">
            <h1 className="atb-brand-name">{settings.name || "ABC Restaurant"}</h1>
            <span className="atb-portal-subtitle">Smart Restaurant Management ERP</span>
          </div>
        </div>

        {/* Desktop Top Navigation Pills (>=1024px replaces mobile bottom bar) */}
        <nav className="atb-desktop-nav" aria-label="Primary Desktop Navigation">
          <button
            type="button"
            className={`atb-dnav-btn ${activeDownTab === 'home' ? 'active' : ''}`}
            onClick={() => setActiveDownTab('home')}
          >
            <HomeIcon size={15} />
            <span>Home</span>
          </button>
          <button
            type="button"
            className={`atb-dnav-btn ${activeDownTab === 'order' ? 'active' : ''}`}
            onClick={() => { setActiveDownTab('order'); setOrderSubTab('all-orders'); }}
          >
            <ShoppingBag size={15} />
            <span>Order</span>
            {activeOrdersCount > 0 && <span className="atb-dnav-pill">{activeOrdersCount}</span>}
          </button>
          <button
            type="button"
            className={`atb-dnav-btn ${activeDownTab === 'edit-price' ? 'active' : ''}`}
            onClick={() => setActiveDownTab('edit-price')}
          >
            <Edit2 size={15} />
            <span>Edit Price</span>
          </button>
          <button
            type="button"
            className={`atb-dnav-btn ${activeDownTab === 'report' ? 'active' : ''}`}
            onClick={() => { setActiveDownTab('report'); setReportSubTab('reports'); }}
          >
            <BarChart3 size={15} />
            <span>Report</span>
          </button>
          <button
            type="button"
            className={`atb-dnav-btn ${activeDownTab === 'billing' ? 'active' : ''}`}
            onClick={() => { setActiveDownTab('billing'); setBillingSubTab('bills'); }}
          >
            <Receipt size={15} />
            <span>Billing</span>
          </button>
        </nav>

        <div className="atb-right">
          {/* Quick Notifications Button */}
          <button 
            type="button"
            className="atb-icon-action-btn"
            onClick={() => {
              setActiveDownTab('menu');
              setMenuSubTab('notifications');
            }}
            title="Notifications"
          >
            <Bell size={17} />
            {(pendingRequestsCount + activeDeliveryCount) > 0 && (
              <span className="atb-badge-alert">{pendingRequestsCount + activeDeliveryCount}</span>
            )}
          </button>

          {/* Quick Print Last Order */}
          {orders[0] && (
            <button 
              type="button"
              className="atb-icon-action-btn print-quick"
              onClick={() => handlePrint(orders[0])}
              title="Print Last Order Receipt"
            >
              <Printer size={17} />
            </button>
          )}

          {/* Quick Switch to Waiter Mode */}
          {onSwitchRole && (
            <button 
              type="button"
              className="atb-waiter-btn"
              onClick={() => onSwitchRole('waiter')}
              title="Switch to Waiter Portal"
            >
              <UtensilsCrossed size={14} />
              <span className="atb-waiter-label">Waiter<span className="atb-waiter-suffix"> Mode</span></span>
            </button>
          )}

          {/* Logout */}
          <button type="button" className="atb-logout-btn" onClick={onLogout} title="Logout">
            <LogOut size={16} />
            <span className="atb-logout-label">Logout</span>
          </button>
        </div>
      </header>

      {/* ========================================================= */}
      {/* 🖥️ DESKTOP SIDEBAR + MAIN CONTENT SHELL */}
      {/* ========================================================= */}
      <div className="admin-body-shell">
        <aside className="admin-desktop-sidebar" aria-label="Desktop ERP Sidebar">
          {sidebarInnerContent}
        </aside>
        <main className="admin-main-viewport">
        {/* ========================================================= */}
        {/* TAB 1: 🏠 HOME (01. Dashboard, 14. Notifications, 16. Account) */}
        {/* ========================================================= */}
        {activeDownTab === 'home' && (
          <div className="tab-view-container home-dashboard-view">
            <div className="dashboard-hero-metric-bar">
              <div className="dhmb-title-col">
                <h2>Today's Summary</h2>
              </div>
              <div className="dhaba-live-clock">
                <Clock size={14} color="#EA580C" />
                <span>{new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>

            {/* KPI Cards Grid (2x2 on mobile, 4-col on desktop) */}
            <div className="kpi-cards-grid">
              <div className="kpi-card total-rev" onClick={() => setActiveDownTab('report')}>
                <div className="kpi-card-header">
                  <span>Total Sales</span>
                  <span className="kpi-icon-chip green"><DollarSign size={15} /></span>
                </div>
                <h3>₹{totalSalesToday.toLocaleString('en-IN')}</h3>
                <small>{orders.length} {orders.length === 1 ? 'order' : 'orders'} today</small>
              </div>

              <div className="kpi-card live-orders" onClick={() => setActiveDownTab('order')}>
                <div className="kpi-card-header">
                  <span>Active Orders</span>
                  <span className="kpi-icon-chip orange"><ShoppingBag size={15} /></span>
                </div>
                <h3>{activeOrdersCount}</h3>
                <small>{activeDeliveryCount} {activeDeliveryCount === 1 ? 'delivery' : 'deliveries'}</small>
              </div>

              <div className="kpi-card cash-col" onClick={() => { setActiveDownTab('report'); setReportSubTab('daily-closing'); }}>
                <div className="kpi-card-header">
                  <span>Cash in Hand</span>
                  <span className="kpi-icon-chip blue"><Wallet size={15} /></span>
                </div>
                <h3>{netClosingCashToday < 0 ? `-₹${Math.abs(netClosingCashToday).toLocaleString('en-IN')}` : `₹${netClosingCashToday.toLocaleString('en-IN')}`}</h3>
                <small>Open ₹{openingCash} • Cash ₹{cashSalesToday}</small>
              </div>

              <div className="kpi-card upi-col" onClick={() => { setActiveDownTab('billing'); setBillingSubTab('payments'); }}>
                <div className="kpi-card-header">
                  <span>UPI & Card</span>
                  <span className="kpi-icon-chip purple"><CreditCard size={15} /></span>
                </div>
                <h3>₹{(upiSalesToday + cardSalesToday).toLocaleString('en-IN')}</h3>
                <small>UPI ₹{upiSalesToday} • Card ₹{cardSalesToday}</small>
              </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="dashboard-quick-actions-strip">
              <button 
                type="button"
                className="dqa-btn primary"
                onClick={() => {
                  setActiveDownTab('billing');
                  setBillingSubTab('create-bill');
                }}
              >
                <Plus size={16} />
                <span>Quick Bill</span>
              </button>
              <button 
                type="button"
                className="dqa-btn"
                onClick={() => {
                  setActiveDownTab('order');
                  setOrderSubTab('tables');
                }}
              >
                <TableIcon size={16} />
                <span>Tables</span>
              </button>
              <button 
                type="button"
                className="dqa-btn"
                onClick={() => setActiveDownTab('edit-price')}
              >
                <Edit2 size={16} />
                <span>Edit Prices</span>
              </button>
              <button 
                type="button"
                className="dqa-btn"
                onClick={() => {
                  setActiveDownTab('report');
                  setReportSubTab('daily-closing');
                }}
              >
                <Receipt size={16} />
                <span>Day Closing</span>
              </button>
            </div>

            {/* Actionable Alerts (only shown when attention needed) */}
            {(pendingRequestsCount > 0 || lowStockCount > 0 || activeDeliveryCount > 0) && (
              <div className="alerts-feed-list">
                {pendingRequestsCount > 0 && (
                  <div className="alert-item-card urgent" onClick={() => { setActiveDownTab('order'); setOrderSubTab('assistance'); }}>
                    <Bell size={16} color="#DC2626" />
                    <span><strong>{pendingRequestsCount}</strong> table {pendingRequestsCount === 1 ? 'call' : 'calls'} waiting</span>
                    <button type="button" className="btn-resolve-shortcut">Attend</button>
                  </div>
                )}

                {lowStockCount > 0 && (
                  <div className="alert-item-card warning" onClick={() => { setActiveDownTab('menu'); setMenuSubTab('inventory'); }}>
                    <AlertTriangle size={16} color="#D97706" />
                    <span><strong>{lowStockCount}</strong> {lowStockCount === 1 ? 'item' : 'items'} low on stock</span>
                    <button type="button" className="btn-resolve-shortcut">Restock</button>
                  </div>
                )}

                {activeDeliveryCount > 0 && (
                  <div className="alert-item-card info" onClick={() => { setActiveDownTab('order'); setOrderSubTab('delivery'); }}>
                    <Bike size={16} color="#2563EB" />
                    <span><strong>{activeDeliveryCount}</strong> active {activeDeliveryCount === 1 ? 'delivery' : 'deliveries'}</span>
                    <button type="button" className="btn-resolve-shortcut">Track</button>
                  </div>
                )}
              </div>
            )}

            {/* Recent Orders */}
            <div className="dash-box recent-orders-box">
              <div className="dash-box-header">
                <h3>Recent Orders</h3>
                <button className="link-text-btn" onClick={() => setActiveDownTab('order')}>
                  See All ({orders.length}) →
                </button>
              </div>

              <div className="recent-orders-stream">
                {orders.slice(0, 5).map(ord => (
                  <div key={ord.id} className="stream-order-row" onClick={() => setActiveDownTab('order')}>
                    <div className="sor-left">
                      <div className="sor-badge">
                        {ord.tokenNumber ? `#${ord.tokenNumber}` : `T-${cleanTableNumber(ord.tableNumber) || '1'}`}
                      </div>
                      <div className="sor-text-col">
                        <strong>#{ord.id} • {ord.orderType || 'Dine-in'}</strong>
                        <p>{ord.items?.map(i => `${i.quantity}x ${i.name}`).join(', ')}</p>
                      </div>
                    </div>

                    <div className="sor-right">
                      <strong>₹{ord.netTotal || ord.total}</strong>
                      <span className={`sor-status ${String(ord.status || 'Pending').toLowerCase()}`}>
                        {ord.status || 'Pending'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: 📦 ORDER (02. Order Management, 03. Table Management) */}
        {/* ========================================================= */}
        {activeDownTab === 'order' && (
          <div className="tab-view-container orders-management-view">
            {/* Top Sub-Nav Pills */}
            <div className="sub-module-nav-pills">
              <button 
                type="button"
                className={`smn-pill ${orderSubTab === 'all-orders' ? 'active' : ''}`}
                onClick={() => setOrderSubTab('all-orders')}
              >
                <ShoppingBag size={14} /> All Orders ({orders.length})
              </button>

              <button 
                type="button"
                className={`smn-pill ${orderSubTab === 'delivery' ? 'active' : ''}`}
                onClick={() => setOrderSubTab('delivery')}
              >
                <Bike size={14} /> Delivery ({activeDeliveryCount})
              </button>

              <button 
                type="button"
                className={`smn-pill ${orderSubTab === 'takeaway' ? 'active' : ''}`}
                onClick={() => setOrderSubTab('takeaway')}
              >
                <Box size={14} /> Parcel
              </button>

              <button 
                type="button"
                className={`smn-pill ${orderSubTab === 'tables' ? 'active' : ''}`}
                onClick={() => setOrderSubTab('tables')}
              >
                <TableIcon size={14} /> Tables
              </button>

              <button 
                type="button"
                className={`smn-pill ${orderSubTab === 'assistance' ? 'active' : ''}`}
                onClick={() => setOrderSubTab('assistance')}
              >
                <Bell size={14} /> Calls ({pendingRequestsCount})
              </button>

              <button 
                type="button"
                className={`smn-pill ${orderSubTab === 'qr' ? 'active' : ''}`}
                onClick={() => setOrderSubTab('qr')}
              >
                <QrCode size={14} /> QR
              </button>
            </div>

            {/* Sub-view: All Orders Pipeline */}
            {orderSubTab === 'all-orders' && (
              <div className="orders-pipeline-subview">
                {justSentAlert && (
                  <div style={{
                    background: '#ECFDF5',
                    color: '#065F46',
                    border: '1.5px solid #6EE7B7',
                    padding: '12px 18px',
                    borderRadius: '14px',
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontWeight: '700',
                    fontSize: '0.92rem',
                    boxShadow: '0 4px 14px rgba(16, 185, 129, 0.15)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <CheckCircle2 size={18} color="#059669" />
                      <span>{justSentAlert}</span>
                    </div>
                    <button 
                      onClick={() => setJustSentAlert(null)}
                      style={{ background: 'transparent', border: 'none', color: '#065F46', fontWeight: '800', cursor: 'pointer', fontSize: '1.1rem' }}
                    >
                      ✕
                    </button>
                  </div>
                )}
                {/* Search & Stage Filter (Single Line) */}
                <div className="order-pipeline-filter-bar">
                  <div className="opfb-search-box">
                    <Search size={15} color="#64748B" />
                    <input 
                      type="text" 
                      placeholder="Search table, #ID, phone..."
                      value={orderSearch}
                      onChange={e => setOrderSearch(e.target.value)}
                    />
                    {orderSearch && (
                      <button type="button" className="opfb-clear-btn" onClick={() => setOrderSearch('')}>
                        <X size={13} />
                      </button>
                    )}
                  </div>

                  <select
                    className={`opfb-stage-select ${orderStageFilter !== 'ALL' ? 'active' : ''}`}
                    value={orderStageFilter}
                    onChange={e => setOrderStageFilter(e.target.value)}
                    aria-label="Filter orders by status"
                  >
                    <option value="ALL">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Kitchen">Kitchen</option>
                    <option value="Ready">Ready</option>
                    <option value="Served">Served</option>
                    <option value="Billed">Billed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                {/* Orders Cards Grid */}
                <div className="orders-cards-responsive-grid">
                  {filteredOrders.length === 0 ? (
                    <div className="empty-orders-state">
                      <ShoppingBag size={42} color="#CBD5E1" />
                      <h3>No Orders Here</h3>
                      <p>No orders match your current filter or search.</p>
                    </div>
                  ) : (
                    filteredOrders.map(o => (
                      <div key={o.id} className={`order-card-tile ${(o.status || 'Pending').toLowerCase()}`}>
                        <div className="oct-header">
                          <div className="oct-title-group">
                            <span className="oct-table-badge">
                              {o.tokenNumber ? `Token #${o.tokenNumber}` : `Table ${cleanTableNumber(o.tableNumber) || '1'}`}
                            </span>
                            <span className="oct-order-id">#{o.id}</span>
                          </div>
                          <div className="oct-right-meta">
                            <strong className="oct-net-price">₹{o.netTotal || o.total}</strong>
                            <span className={`oct-status-tag ${(o.status || 'Pending').toLowerCase()}`}>
                              {o.status || 'Pending'}
                            </span>
                          </div>
                        </div>

                        <div className="oct-items-list">
                          {o.items?.map((it, idx) => (
                            <div key={idx} className="oct-item-row">
                              <span><strong>{it.quantity}×</strong> {it.name}</span>
                              <span>₹{it.price * it.quantity}</span>
                            </div>
                          ))}
                        </div>

                        {o.customerMobile && (
                          <div className="oct-cust-row">
                            {o.customerName || 'Guest'} • {o.customerMobile}
                          </div>
                        )}

                        {o.deliveryAddress && (
                          <div className="oct-delivery-address-note">
                            📍 {o.deliveryAddress.houseNo}, {o.deliveryAddress.streetArea}
                          </div>
                        )}

                        <div className="oct-actions-bar">
                          {o.status === 'Billed' ? (
                            <button 
                              type="button"
                              className="btn-stg btn-bill-done" 
                              onClick={() => {
                                setActiveDownTab('billing');
                                setBillingSubTab('bills');
                              }}
                              title="Billed & Saved in Billing Page (Click to View)"
                            >
                              <CheckCircle2 size={15} /> Billed
                            </button>
                          ) : (
                            <button 
                              type="button"
                              className="btn-stg btn-bill-action" 
                              onClick={() => handleBillOrder(o)}
                              title="Bill this order and store in Billing Page"
                            >
                              <Receipt size={15} /> Bill
                            </button>
                          )}

                          <button 
                            type="button"
                            className="btn-stg btn-wa" 
                            onClick={() => sendWhatsAppBill(o)}
                            title="Send WhatsApp Bill"
                          >
                            <Send size={15} /> WA Bill
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Sub-view: Online Delivery Logistics */}
            {orderSubTab === 'delivery' && (
              <DeliveryManagement 
                orders={orders}
                onUpdateDeliveryStatus={updateDeliveryStatus}
                onAssignRider={assignDeliveryRider}
                onPrintDeliveryBill={handlePrint}
                settings={settings}
              />
            )}

            {/* Sub-view: Takeaway Parcel Pipeline */}
            {orderSubTab === 'takeaway' && (
              <TakeawayManagement 
                orders={orders}
                onUpdateTakeawayStatus={updateTakeawayStatus}
                onPrintBill={handlePrint}
                settings={settings}
              />
            )}

            {/* Sub-view: Live Table Layout */}
            {orderSubTab === 'tables' && (
              <LiveTableOverview 
                orders={orders} 
                onSelectTable={(tblNo, ord) => onSelectTableForOrder(tblNo, ord)}
                onPrintBill={handlePrint}
              />
            )}

            {/* Sub-view: Customer Table Calls / Assistance */}
            {orderSubTab === 'assistance' && (
              <CustomerAssistance 
                requests={tableRequests}
                onResolveRequest={(reqId) => {
                  setTableRequests(tableRequests.map(r => r.id === reqId ? { ...r, status: 'Resolved', resolvedAt: new Date().toISOString() } : r));
                }}
                onClearAll={() => setTableRequests(tableRequests.filter(r => r.status !== 'Resolved'))}
              />
            )}

            {/* Sub-view: QR Generator */}
            {orderSubTab === 'qr' && (
              <QRTableGenerator settings={settings} totalTablesCount={20} />
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: 💳 BILLING (04. Billing Management, 05. Payment Management) */}
        {/* ========================================================= */}
        {activeDownTab === 'billing' && (
          <div className="tab-view-container billing-management-view">
            {/* Top Sub-Nav Pills */}
            <div className="sub-module-nav-pills">
              <button 
                className={`smn-pill ${billingSubTab === 'bills' ? 'active' : ''}`}
                onClick={() => setBillingSubTab('bills')}
              >
                <Receipt size={14} /> Bills ({orders.length})
              </button>

              <button 
                className={`smn-pill ${billingSubTab === 'create-bill' ? 'active' : ''}`}
                onClick={() => setBillingSubTab('create-bill')}
              >
                <Plus size={14} /> Quick Bill
              </button>

              <button 
                className={`smn-pill ${billingSubTab === 'payments' ? 'active' : ''}`}
                onClick={() => setBillingSubTab('payments')}
              >
                <CreditCard size={14} /> Payments
              </button>
            </div>

            {/* Sub-view: Create New Bill (POS) */}
            {billingSubTab === 'create-bill' && (
              <div className="create-bill-pos-container">
                <div className="cbp-left-menu">
                  <div className="cbp-search">
                    <Search size={16} />
                    <input 
                      type="text" 
                      placeholder="Search dishes to add to bill..."
                      value={menuSearch}
                      onChange={e => setMenuSearch(e.target.value)}
                    />
                  </div>

                  <div className="cbp-menu-grid">
                    {menu.filter(m => !menuSearch || m.name.toLowerCase().includes(menuSearch.toLowerCase())).map(item => {
                      const qty = billItems[item.id] || 0;
                      return (
                        <div 
                          key={item.id} 
                          className="cbp-menu-item-tile"
                          onClick={() => {
                            setBillItems(prev => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }));
                          }}
                        >
                          <div className="cmit-name">
                            <span className={`veg-dot ${item.veg ? 'veg' : 'non-veg'}`} />
                            <strong>{item.name}</strong>
                          </div>
                          <div className="cmit-price-qty">
                            <span>₹{item.price}</span>
                            {qty > 0 && <span className="cmit-qty-badge">{qty}</span>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="cbp-right-invoice-card">
                  <h3>New Tax Invoice (POS)</h3>
                  
                  <div className="cbp-meta-inputs">
                    <div>
                      <label>Table #</label>
                      <input 
                        type="text" 
                        value={billTableNo} 
                        onChange={e => setBillTableNo(e.target.value)}
                        placeholder="Table 1" 
                      />
                    </div>
                    <div>
                      <label>Customer Mobile</label>
                      <input 
                        type="tel" 
                        maxLength={10}
                        value={billCustomerMobile} 
                        onChange={e => setBillCustomerMobile(e.target.value)}
                        placeholder="9000000000" 
                      />
                    </div>
                  </div>

                  {/* Bill Items List */}
                  <div className="cbp-selected-items-list">
                    {Object.keys(billItems).length === 0 ? (
                      <p className="no-items-hint">Tap any dish on the left to add it to the bill</p>
                    ) : (
                      Object.entries(billItems).map(([id, qty]) => {
                        const item = menu.find(m => String(m.id) === String(id));
                        if (!item) return null;
                        return (
                          <div key={id} className="cbp-bill-row">
                            <span className="cbr-name">{item.name}</span>
                            <div className="cbr-qty-stepper">
                              <button onClick={() => {
                                setBillItems(prev => {
                                  const c = { ...prev };
                                  if (c[id] <= 1) delete c[id];
                                  else c[id] -= 1;
                                  return c;
                                });
                              }}>-</button>
                              <span>{qty}</span>
                              <button onClick={() => {
                                setBillItems(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
                              }}>+</button>
                            </div>
                            <span className="cbr-total">₹{item.price * qty}</span>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Bill Calculation */}
                  <div className="cbp-calc-box">
                    <div className="calc-row">
                      <span>Subtotal</span>
                      <span>₹{billSubtotal}</span>
                    </div>
                    <div className="calc-row">
                      <span>GST ({settings.gst || 5}%)</span>
                      <span>₹{billGst}</span>
                    </div>
                    <div className="calc-row">
                      <span>Discount (₹)</span>
                      <input 
                        type="number" 
                        value={billDiscount} 
                        onChange={e => setBillDiscount(Number(e.target.value) || 0)}
                        style={{ width: 70, textAlign: 'right', padding: 3 }}
                      />
                    </div>
                    <div className="calc-row grand-total">
                      <strong>Net Payable</strong>
                      <strong>₹{billNetTotal}</strong>
                    </div>
                  </div>

                  {/* Payment Method Selector */}
                  <div className="cbp-payment-tabs">
                    {['Cash', 'UPI', 'Card'].map(pm => (
                      <button 
                        key={pm}
                        className={`pm-btn ${billPayMethod === pm ? 'active' : ''}`}
                        onClick={() => setBillPayMethod(pm)}
                      >
                        {pm === 'Cash' && '💵 '}
                        {pm === 'UPI' && '📱 '}
                        {pm === 'Card' && '💳 '}
                        {pm}
                      </button>
                    ))}
                  </div>

                  <button 
                    className="btn-generate-bill-print"
                    onClick={handleCreateQuickBill}
                  >
                    <Printer size={18} /> Print & Settle Invoice (₹{billNetTotal})
                  </button>
                </div>
              </div>
            )}

            {/* Sub-view: Bills & Invoices List */}
            {billingSubTab === 'bills' && (
              <div className="invoices-list-subview">
                <div className="invoices-summary-strip">
                  <div className="iss-box">
                    <span>Total Bills</span>
                    <strong>{orders.length}</strong>
                  </div>
                  <div className="iss-box">
                    <span>Paid</span>
                    <strong style={{ color: '#16A34A' }}>{orders.filter(o => o.status === 'Billed').length}</strong>
                  </div>
                  <div className="iss-box">
                    <span>Pending</span>
                    <strong style={{ color: '#EA580C' }}>{orders.filter(o => o.status !== 'Billed' && o.status !== 'Cancelled').length}</strong>
                  </div>
                  <div className="iss-box">
                    <span>Total Amount</span>
                    <strong>₹{totalSalesToday.toLocaleString('en-IN')}</strong>
                  </div>
                </div>

                <div className="bill-cards-list">
                  {orders.length === 0 ? (
                    <div className="bill-empty-box">No bills generated yet.</div>
                  ) : (
                    orders.map(ord => {
                      const itemCount = ord.items?.length || 0;
                      const tableLabel = ord.tokenNumber ? `Token #${ord.tokenNumber}` : `Table ${cleanTableNumber(ord.tableNumber) || '1'}`;
                      const timeStr = new Date(ord.timestamp || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                      return (
                        <div key={ord.id} className="bill-mobile-card">
                          <div className="bmc-top">
                            <div className="bmc-title-wrap">
                              <strong>{tableLabel}</strong>
                              <span className="bmc-id">#{ord.id}</span>
                            </div>
                            <span className={`status-pill ${(ord.status || 'Pending').toLowerCase()}`}>
                              {ord.status || 'Pending'}
                            </span>
                          </div>

                          <div className="bmc-mid">
                            <div className="bmc-meta">
                              <span>{timeStr}</span>
                              <span>•</span>
                              <span>{ord.customerName || 'Walk-in'}</span>
                              <span>•</span>
                              <span>{itemCount} {itemCount === 1 ? 'item' : 'items'}</span>
                              <span>•</span>
                              <span className="pay-method-badge">{ord.paymentMethod || 'Cash'}</span>
                            </div>
                            <strong className="bmc-amount">₹{(ord.netTotal || ord.total || 0).toLocaleString('en-IN')}</strong>
                          </div>

                          <div className="bmc-actions">
                            <button type="button" className="bmc-btn" onClick={() => handlePrint(ord)}>
                              <Printer size={14} /> Print
                            </button>
                            <button type="button" className="bmc-btn wa" onClick={() => sendWhatsAppBill(ord)}>
                              <Send size={14} /> WA Bill
                            </button>
                            {ord.status !== 'Billed' && (
                              <button
                                type="button"
                                className="bmc-btn settle"
                                onClick={() => updateStatus(ord.id, 'Billed')}
                              >
                                <CheckCircle2 size={14} /> Settle
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {/* Sub-view: 05. Payment Management & Reconciliation */}
            {billingSubTab === 'payments' && (
              <div className="payments-reconciliation-subview">
                <div className="pay-method-cards-grid">
                  <div className="pm-stat-card cash">
                    <div className="pmsc-header">
                      <span>Cash</span>
                      <Wallet size={18} color="#16A34A" />
                    </div>
                    <h3>₹{cashSalesToday.toLocaleString('en-IN')}</h3>
                    <p>Cash collected</p>
                  </div>

                  <div className="pm-stat-card upi">
                    <div className="pmsc-header">
                      <span>UPI</span>
                      <CreditCard size={18} color="#0284C7" />
                    </div>
                    <h3>₹{upiSalesToday.toLocaleString('en-IN')}</h3>
                    <p>GPay / PhonePe</p>
                  </div>

                  <div className="pm-stat-card card">
                    <div className="pmsc-header">
                      <span>Card POS</span>
                      <CreditCard size={18} color="#7C3AED" />
                    </div>
                    <h3>₹{cardSalesToday.toLocaleString('en-IN')}</h3>
                    <p>Debit / Credit</p>
                  </div>
                </div>

                <div className="payments-log-card">
                  <h4>Recent Payments ({orders.length})</h4>
                  {orders.length === 0 ? (
                    <div className="bill-empty-box">No payment records yet.</div>
                  ) : (
                    <div className="pay-log-list">
                      {orders.map(o => (
                        <div key={o.id} className="pay-log-row">
                          <div className="pll-left">
                            <div className="pll-top">
                              <strong>#{o.id}</strong>
                              <span className="pay-method-badge">{o.paymentMethod || 'Cash'}</span>
                            </div>
                            <span className="pll-sub">
                              TXN-{o.id.replace('ORD-', '')} • {o.customerName || 'Guest'}
                            </span>
                          </div>
                          <div className="pll-right">
                            <strong className="bmc-amount">₹{(o.netTotal || o.total || 0).toLocaleString('en-IN')}</strong>
                            <span className="pay-status-badge success">✓ Paid</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3 (DOWNBAR): ✏️ EDIT MENU PRICES (Synced Across All Pages) */}
        {/* ========================================================= */}
        {activeDownTab === 'edit-price' && (
          <div className="tab-view-container edit-price-view">
            <div className="ep-top-row">
              <div className="ep-title-group">
                <h2>Edit Prices</h2>
                <span className="ep-count-pill">{menu.length} items</span>
              </div>
              {Object.keys(priceDrafts).some(id => {
                const orig = menu.find(m => String(m.id) === String(id));
                const num = Math.round(Number(priceDrafts[id]));
                return orig && !Number.isNaN(num) && num >= 1 && num !== orig.price;
              }) && (
                <button
                  type="button"
                  className="ep-save-all-btn"
                  onClick={handleSaveAllMenuPrices}
                >
                  <Check size={15} /> Save All
                </button>
              )}
            </div>

            {priceSavedBanner && (
              <div className="ep-saved-toast">
                <CheckCircle2 size={16} />
                <span>{priceSavedBanner}</span>
              </div>
            )}

            {/* Search & Category Filter (Single Line) */}
            <div className="ep-controls-bar">
              <div className="ep-search-box">
                <Search size={15} />
                <input
                  type="text"
                  placeholder="Search dish or #..."
                  value={priceSearch}
                  onChange={e => setPriceSearch(e.target.value)}
                />
                {priceSearch && (
                  <button type="button" className="ep-clear-btn" onClick={() => setPriceSearch('')}>
                    <X size={13} />
                  </button>
                )}
              </div>

              <select
                className={`ep-cat-select ${priceCategoryFilter !== 'ALL' ? 'active' : ''}`}
                value={priceCategoryFilter}
                onChange={e => setPriceCategoryFilter(e.target.value)}
                aria-label="Filter dishes by category"
              >
                {priceCategories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'ALL' ? `All (${menu.length})` : cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Clean Single-Row Menu Price List */}
            <div className="ep-items-grid">
              {menu
                .filter(item => {
                  if (priceCategoryFilter !== 'ALL' && item.category !== priceCategoryFilter) return false;
                  if (!priceSearch.trim()) return true;
                  const q = priceSearch.toLowerCase();
                  return (
                    (item.name || '').toLowerCase().includes(q) ||
                    String(item.no || item.id).toLowerCase().includes(q) ||
                    (item.category || '').toLowerCase().includes(q)
                  );
                })
                .map(item => {
                  const draftVal = priceDrafts[item.id] !== undefined ? priceDrafts[item.id] : String(item.price);
                  const numericDraft = Math.round(Number(draftVal));
                  const isDirty = priceDrafts[item.id] !== undefined && !Number.isNaN(numericDraft) && numericDraft >= 1 && numericDraft !== item.price;
                  const wasJustSaved = !!recentlyUpdatedIds[item.id];

                  return (
                    <div key={item.id} className={`ep-item-card ${isDirty ? 'dirty' : ''} ${wasJustSaved ? 'saved' : ''}`}>
                      <div className="ep-item-left">
                        <span className={`ep-veg-dot ${item.veg ? 'veg' : 'non-veg'}`} />
                        <div className="ep-item-text">
                          <h4 className="ep-item-name">{item.name}</h4>
                          <span className="ep-item-sub">#{item.no || item.id} • {item.category}</span>
                        </div>
                      </div>

                      <div className="ep-price-editor-controls">
                        <div className="ep-input-wrap">
                          <span className="ep-rupee-symbol">₹</span>
                          <input
                            type="number"
                            min="1"
                            className="ep-price-input"
                            value={draftVal}
                            onChange={e => setPriceDrafts(prev => ({ ...prev, [item.id]: e.target.value }))}
                            onKeyDown={e => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleUpdateMenuPrice(item, draftVal);
                              }
                            }}
                          />
                        </div>

                        <button
                          type="button"
                          className={`ep-save-btn ${isDirty ? 'active' : (wasJustSaved ? 'done' : '')}`}
                          onClick={() => handleUpdateMenuPrice(item, draftVal)}
                          disabled={!isDirty && !wasJustSaved}
                        >
                          {wasJustSaved ? <Check size={15} /> : 'Save'}
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: 📊 REPORT (10. Reports & Analytics, 11. Expenses, 12. Daily Closing) */}
        {/* ========================================================= */}
        {activeDownTab === 'report' && (
          <div className="tab-view-container reports-management-view">
            {/* Top Sub-Nav Pills */}
            <div className="sub-module-nav-pills">
              <button 
                type="button"
                className={`smn-pill ${reportSubTab === 'reports' ? 'active' : ''}`}
                onClick={() => setReportSubTab('reports')}
              >
                <TrendingUp size={14} /> Reports
              </button>

              <button 
                type="button"
                className={`smn-pill ${reportSubTab === 'expenses' ? 'active' : ''}`}
                onClick={() => setReportSubTab('expenses')}
              >
                <DollarSign size={14} /> Expenses ({expenses.length})
              </button>

              <button 
                type="button"
                className={`smn-pill ${reportSubTab === 'daily-closing' ? 'active' : ''}`}
                onClick={() => setReportSubTab('daily-closing')}
              >
                <Receipt size={14} /> Day Closing
              </button>
            </div>

            {/* Sub-view: Reports & Analytics */}
            {reportSubTab === 'reports' && (
              <ReportsAnalytics 
                orders={orders} 
                expenses={expenses} 
                customers={customers} 
              />
            )}

            {/* Sub-view: Expense Tracker */}
            {reportSubTab === 'expenses' && (
              <ExpenseTracker 
                expenses={expenses}
                onAddExpense={(exp) => setExpenses([exp, ...expenses])}
                onDeleteExpense={(expId) => setExpenses(expenses.filter(e => e.id !== expId))}
              />
            )}

            {/* Sub-view: 12. Daily Closing Report */}
            {reportSubTab === 'daily-closing' && (
              <div className="daily-closing-subview">
                <div className="daily-closing-card">
                  <div className="dcc-header">
                    <h2>Day Closing</h2>
                    <span className="dcc-date-pill">
                      {new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>

                  <div className="dcc-breakdown-table">
                    <div className="dcc-row">
                      <span>Opening Cash</span>
                      <div className="dcc-edit-input">
                        <span>₹</span>
                        <input 
                          type="number" 
                          value={openingCash}
                          onChange={e => {
                            const val = Number(e.target.value) || 0;
                            setOpeningCash(val);
                            localStorage.setItem('vrs_opening_cash', String(val));
                          }}
                        />
                      </div>
                    </div>

                    <div className="dcc-row">
                      <span>Cash Sales</span>
                      <strong>+ ₹{cashSalesToday.toLocaleString('en-IN')}</strong>
                    </div>

                    <div className="dcc-row">
                      <span>UPI Sales</span>
                      <strong>+ ₹{upiSalesToday.toLocaleString('en-IN')}</strong>
                    </div>

                    <div className="dcc-row">
                      <span>Card Sales</span>
                      <strong>+ ₹{cardSalesToday.toLocaleString('en-IN')}</strong>
                    </div>

                    <div className="dcc-row expense-row">
                      <span>Cash Expenses</span>
                      <strong style={{ color: '#DC2626' }}>- ₹{totalExpensesToday.toLocaleString('en-IN')}</strong>
                    </div>

                    <div className="dcc-divider" />

                    <div className="dcc-row net-total-row">
                      <div className="dcc-net-label">
                        <strong>Expected Cash</strong>
                        <small>Opening + Cash − Expenses</small>
                      </div>
                      <strong className="grand-cash-amount">
                        {netClosingCashToday < 0 ? '-' : ''}₹{Math.abs(netClosingCashToday).toLocaleString('en-IN')}
                      </strong>
                    </div>

                    <div className="dcc-row grand-total-day">
                      <span>Total Sales Today</span>
                      <strong style={{ color: '#16A34A', fontSize: '1.15rem' }}>₹{totalSalesToday.toLocaleString('en-IN')}</strong>
                    </div>
                  </div>

                  <div className="dcc-actions">
                    <button 
                      className="btn-finalize-day"
                      onClick={() => {
                        setIsDayClosed(true);
                        alert(`✅ Daily Closing Finalized!\nOpening Cash: ₹${openingCash}\nTotal Sales: ₹${totalSalesToday}\nExpenses: ₹${totalExpensesToday}\nClosing Cash: ₹${netClosingCashToday}`);
                        window.print();
                      }}
                    >
                      <CheckCircle2 size={16} /> Finalize & Print Closing
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 5: 🍽️ MENU (06. Menu, 07. Inventory, 08. Purchase, 09. Staff, 13. CRM, 15. Settings) */}
        {/* ========================================================= */}
        {activeDownTab === 'menu' && (
          <div className="tab-view-container operations-management-view">
            {/* Top Sub-Nav Pills */}
            <div className="sub-module-nav-pills">
              <button 
                type="button"
                className={`smn-pill ${menuSubTab === 'menu-items' ? 'active' : ''}`}
                onClick={() => setMenuSubTab('menu-items')}
              >
                <Package size={14} /> Dishes ({menu.length})
              </button>

              <button 
                type="button"
                className={`smn-pill ${menuSubTab === 'inventory' ? 'active' : ''}`}
                onClick={() => setMenuSubTab('inventory')}
              >
                <Boxes size={14} /> Inventory
              </button>

              <button 
                type="button"
                className={`smn-pill ${menuSubTab === 'purchase' ? 'active' : ''}`}
                onClick={() => setMenuSubTab('purchase')}
              >
                <Truck size={14} /> Purchases
              </button>

              <button 
                type="button"
                className={`smn-pill ${menuSubTab === 'staff' ? 'active' : ''}`}
                onClick={() => setMenuSubTab('staff')}
              >
                <Users size={14} /> Staff
              </button>

              <button 
                type="button"
                className={`smn-pill ${menuSubTab === 'crm' ? 'active' : ''}`}
                onClick={() => setMenuSubTab('crm')}
              >
                <MessageSquare size={14} /> Customers
              </button>

              <button 
                type="button"
                className={`smn-pill ${menuSubTab === 'offers' ? 'active' : ''}`}
                onClick={() => setMenuSubTab('offers')}
              >
                <TagIcon size={14} /> Offers
              </button>

              <button 
                type="button"
                className={`smn-pill ${menuSubTab === 'settings' ? 'active' : ''}`}
                onClick={() => setMenuSubTab('settings')}
              >
                <Settings size={14} /> Settings
              </button>

              <button 
                type="button"
                className={`smn-pill ${menuSubTab === 'account' ? 'active' : ''}`}
                onClick={() => setMenuSubTab('account')}
              >
                <UserCheck size={14} /> Account
              </button>
            </div>

            {/* Sub-view: 06. Menu Management */}
            {menuSubTab === 'menu-items' && (
              <div className="menu-mgmt-subview">
                <div className="menu-mgmt-header-row">
                  <div className="mmh-search">
                    <Search size={16} />
                    <input 
                      type="text" 
                      placeholder="Search menu dishes..."
                      value={menuSearch}
                      onChange={e => setMenuSearch(e.target.value)}
                    />
                  </div>

                  <button 
                    className="btn-add-new-dish"
                    onClick={() => {
                      const name = prompt("Enter Dish Name:");
                      if (!name) return;
                      const price = parseInt(prompt("Enter Dish Price (₹):") || "100");
                      const category = prompt("Enter Category (e.g. Roti Varieties, Chicken Gravy):") || "Chef Specials";
                      const veg = confirm("Is this dish Pure Veg? (OK = Veg, Cancel = Non-Veg)");
                      const newItem = {
                        id: String(Date.now()),
                        no: String(menu.length + 101),
                        name,
                        price,
                        category,
                        veg,
                        icon: veg ? "🥗" : "🍗"
                      };
                      setMenu([...menu, newItem]);
                    }}
                  >
                    <Plus size={16} /> Add New Dish
                  </button>
                </div>

                <div className="menu-items-table-card">
                  <table className="modern-admin-table">
                    <thead>
                      <tr>
                        <th>Code</th>
                        <th>Dish Name</th>
                        <th>Type</th>
                        <th>Category</th>
                        <th>Price (₹)</th>
                        <th>Availability</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {menu.filter(m => !menuSearch || m.name.toLowerCase().includes(menuSearch.toLowerCase())).map(item => (
                        <tr key={item.id}>
                          <td><strong>#{item.no || item.id}</strong></td>
                          <td>
                            <div className="mit-name-col">
                              <span>{item.icon || (item.veg ? "🥗" : "🍗")}</span>
                              <strong>{item.name}</strong>
                            </div>
                          </td>
                          <td>
                            <span className={`type-tag ${item.veg ? 'veg' : 'non-veg'}`}>
                              {item.veg ? "🟢 Veg" : "🔴 Non-Veg"}
                            </span>
                          </td>
                          <td>{item.category || "General"}</td>
                          <td><strong>₹{item.price}</strong></td>
                          <td>
                            <span className="stock-status-pill in-stock">Available</span>
                          </td>
                          <td>
                            <div className="tbl-btn-actions">
                              <button 
                                className="btn-tbl-action"
                                onClick={() => {
                                  const newPrice = prompt(`Enter new price for ${item.name}:`, String(item.price));
                                  if (newPrice !== null && newPrice.trim() !== '') {
                                    handleUpdateMenuPrice(item, newPrice);
                                  }
                                }}
                              >
                                Edit Price
                              </button>
                              <button 
                                className="btn-tbl-action delete"
                                onClick={() => {
                                  if (confirm(`Delete "${item.name}" from menu?`)) {
                                    setMenu(menu.filter(m => m.id !== item.id));
                                  }
                                }}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Sub-view: 07. Inventory Management */}
            {menuSubTab === 'inventory' && (
              <div className="inventory-mgmt-subview">
                <div className="inv-top-bar" style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <h3 style={{ margin: 0 }}>Inventory</h3>
                    <span style={{ background: '#F1F5F9', color: '#475569', padding: '2px 8px', borderRadius: 999, fontSize: '0.72rem', fontWeight: 700 }}>
                      {inventoryList.length}
                    </span>
                  </div>

                  <button 
                    className="btn-add-inv-item"
                    onClick={() => {
                      const name = prompt("Enter Item Name (e.g. Basmati Rice):");
                      if (!name) return;
                      const stock = Number(prompt("Current Stock Quantity:") || 10);
                      const unit = prompt("Unit (kg / litres / packets):") || "kg";
                      const cost = Number(prompt("Cost Price per unit (₹):") || 50);
                      setInventoryList([
                        ...inventoryList,
                        { id: `INV-${Date.now()}`, name, category: 'General', stock, unit, minThreshold: 10, costPrice: cost }
                      ]);
                    }}
                  >
                    <Plus size={14} /> Add
                  </button>
                </div>

                <div className="inv-table-card">
                  <table className="modern-admin-table inv-compact-table">
                    <thead>
                      <tr>
                        <th>Item</th>
                        <th>Stock</th>
                        <th style={{ textAlign: 'right' }}>Adjust</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inventoryList.map(inv => {
                        const isLow = inv.stock <= inv.minThreshold;
                        return (
                          <tr key={inv.id} className={isLow ? 'inv-row-low' : ''}>
                            <td>
                              <strong className="inv-item-name">{inv.name}</strong>
                              {isLow && <span className="inv-low-tag">LOW</span>}
                            </td>
                            <td className={`inv-stock-val ${isLow ? 'low' : ''}`}>
                              {inv.stock} {inv.unit}
                            </td>
                            <td style={{ textAlign: 'right' }}>
                              <div className="inv-adjust-btns">
                                <button onClick={() => {
                                  setInventoryList(inventoryList.map(i => i.id === inv.id ? { ...i, stock: Math.max(0, i.stock - 5) } : i));
                                }}>-5</button>
                                <button onClick={() => {
                                  setInventoryList(inventoryList.map(i => i.id === inv.id ? { ...i, stock: i.stock + 10 } : i));
                                }}>+10</button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Sub-view: 08. Purchase Management */}
            {menuSubTab === 'purchase' && (
              <div className="purchase-mgmt-subview">
                <div className="inv-top-bar">
                  <div>
                    <h3>Supplier Purchase Orders & Procurement</h3>
                    <p>Track vendor bills, grocery purchases and payments</p>
                  </div>
                  <button 
                    className="btn-add-inv-item"
                    onClick={() => {
                      const supplier = prompt("Enter Supplier Name:");
                      if (!supplier) return;
                      const amount = Number(prompt("Purchase Bill Amount (₹):") || 1000);
                      const items = prompt("Items description:") || "Kitchen Supplies";
                      setPurchaseList([
                        { id: `PO-${Math.floor(100 + Math.random() * 900)}`, supplier, date: new Date().toISOString().split('T')[0], amount, status: 'Paid', items },
                        ...purchaseList
                      ]);
                    }}
                  >
                    <Plus size={16} /> New Purchase Order
                  </button>
                </div>

                <div className="purchase-table-card">
                  <table className="modern-admin-table">
                    <thead>
                      <tr>
                        <th>PO #</th>
                        <th>Supplier</th>
                        <th>Date</th>
                        <th>Items Bought</th>
                        <th>Status</th>
                        <th>Bill Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {purchaseList.map(po => (
                        <tr key={po.id}>
                          <td><strong>{po.id}</strong></td>
                          <td><strong>{po.supplier}</strong></td>
                          <td>{po.date}</td>
                          <td>{po.items}</td>
                          <td><span className="pay-status-badge success">{po.status}</span></td>
                          <td><strong>₹{po.amount}</strong></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Sub-view: 09. Staff Management & Salary */}
            {menuSubTab === 'staff' && (
              <div className="staff-mgmt-subview">
                {/* Single-line Staff / Salary Switcher + Action */}
                <div className="staff-mode-pills">
                  <div className="staff-tabs-left">
                    <button 
                      className={`smn-pill ${staffSubTab === 'members' ? 'active' : ''}`}
                      onClick={() => setStaffSubTab('members')}
                    >
                      <Users size={13} /> Staff ({staffList.length})
                    </button>
                    <button 
                      className={`smn-pill ${staffSubTab === 'salary' ? 'active' : ''}`}
                      onClick={() => setStaffSubTab('salary')}
                      style={staffSubTab === 'salary' ? { background: '#16A34A', color: 'white', borderColor: '#16A34A' } : {}}
                    >
                      <DollarSign size={13} /> Salary ({staffList.filter(s => s.salaryStatus !== 'Paid').length} Due)
                    </button>
                  </div>

                  {staffSubTab === 'members' ? (
                    <button 
                      className="btn-add-inv-item"
                      onClick={() => {
                        const name = prompt("Enter Staff Name:");
                        if (!name) return;
                        const role = prompt("Role (Waiter / Chef / Cashier):") || "Waiter";
                        const phone = prompt("Mobile Number:") || "9000000000";
                        const sal = Number(prompt("Monthly Salary (₹):") || 15000);
                        setStaffList([
                          ...staffList,
                          { id: `STF-${staffList.length + 1}`, name, role, phone, shift: 'Full Shift', tables: 'Assigned', status: 'Active', salary: sal, salaryStatus: 'Pending', advancePaid: 0 }
                        ]);
                      }}
                    >
                      <Plus size={14} /> Add
                    </button>
                  ) : (
                    <button 
                      className="btn-add-inv-item"
                      style={{ background: '#16A34A' }}
                      onClick={() => {
                        const unpaidStaff = staffList.filter(s => s.salaryStatus !== 'Paid');
                        if (unpaidStaff.length === 0) {
                          alert("All staff members have already been paid for this period!");
                          return;
                        }
                        if (window.confirm(`Disburse monthly salary to all ${unpaidStaff.length} pending staff members?`)) {
                          unpaidStaff.forEach(stf => handlePaySalary(stf));
                        }
                      }}
                    >
                      <DollarSign size={13} /> Pay All ({staffList.filter(s => s.salaryStatus !== 'Paid').length})
                    </button>
                  )}
                </div>

                {staffSubTab === 'members' ? (
                  <>
                    <div className="staff-cards-grid">
                      {staffList.map(stf => (
                        <div key={stf.id} className="staff-member-card">
                          <div className="smc-header">
                            <div className="smc-avatar">
                              <UserCheck size={18} color="#EA580C" />
                            </div>
                            <div className="smc-title-col">
                              <h4>{stf.name}</h4>
                              <div className="smc-badges">
                                <span className="smc-role-tag">{stf.role}</span>
                                <span className="smc-status active">• {stf.status}</span>
                              </div>
                            </div>
                            <span className={`smc-pay-pill ${stf.salaryStatus === 'Paid' ? 'paid' : 'pending'}`}>
                              {stf.salaryStatus === 'Paid' ? 'Paid' : 'Pending'}
                            </span>
                          </div>
                          <div className="smc-meta-grid">
                            <a href={`tel:${stf.phone}`} className="smc-meta-item smc-phone-link">
                              <span>Phone</span>
                              <strong>{stf.phone}</strong>
                            </a>
                            <div className="smc-meta-item">
                              <span>Shift</span>
                              <strong>{stf.shift}</strong>
                            </div>
                            <div className="smc-meta-item">
                              <span>Tables</span>
                              <strong>{stf.tables}</strong>
                            </div>
                            <div className="smc-meta-item">
                              <span>Salary</span>
                              <strong>₹{(stf.salary || 15000).toLocaleString('en-IN')}/mo</strong>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="staff-salary-section">
                    {/* 3-Col Compact Payroll KPIs */}
                    <div className="salary-kpi-grid">
                      <div className="salary-kpi-box">
                        <span>Budget</span>
                        <strong>₹{staffList.reduce((acc, s) => acc + (s.salary || 15000), 0).toLocaleString('en-IN')}</strong>
                      </div>
                      <div className="salary-kpi-box paid">
                        <span>Paid</span>
                        <strong>₹{staffList.filter(s => s.salaryStatus === 'Paid').reduce((acc, s) => acc + ((s.salary || 15000) - (s.advancePaid || 0)), 0).toLocaleString('en-IN')}</strong>
                      </div>
                      <div className="salary-kpi-box due">
                        <span>Pending</span>
                        <strong>₹{staffList.filter(s => s.salaryStatus !== 'Paid').reduce((acc, s) => acc + ((s.salary || 15000) - (s.advancePaid || 0)), 0).toLocaleString('en-IN')}</strong>
                      </div>
                    </div>

                    {/* Mobile-friendly Salary Cards */}
                    <div className="salary-cards-list">
                      {staffList.map(stf => {
                        const net = (stf.salary || 15000) - (stf.advancePaid || 0);
                        return (
                          <div key={stf.id} className="salary-mobile-card">
                            <div className="sal-card-top">
                              <div>
                                <strong>{stf.name}</strong>
                                <div className="sal-sub-meta">
                                  <span className="smc-role-tag">{stf.role}</span>
                                  <span>{stf.phone}</span>
                                </div>
                              </div>
                              <div className="sal-net-col">
                                <strong className="sal-net-amt">₹{net.toLocaleString('en-IN')}</strong>
                                <span className={`smc-pay-pill ${stf.salaryStatus === 'Paid' ? 'paid' : 'pending'}`}>
                                  {stf.salaryStatus === 'Paid' ? 'Paid' : 'Pending'}
                                </span>
                              </div>
                            </div>
                            <div className="sal-card-bottom">
                              <span className="sal-breakup">
                                Base ₹{(stf.salary || 15000).toLocaleString('en-IN')}
                                {stf.advancePaid > 0 ? ` • Adv -₹${stf.advancePaid.toLocaleString('en-IN')}` : ''}
                              </span>
                              {stf.salaryStatus === 'Paid' ? (
                                <span className="sal-done-txt">
                                  ✓ {stf.salaryPaidDate ? new Date(stf.salaryPaidDate).toLocaleDateString('en-IN') : 'Paid'}
                                </span>
                              ) : (
                                <button
                                  className="btn-tbl-action settle"
                                  onClick={() => handlePaySalary(stf)}
                                >
                                  Pay Salary
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Sub-view: 13. Customer CRM */}
            {menuSubTab === 'crm' && (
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
                onSendWhatsApp={(cust, type = 'WELCOME') => {
                  const cleanMob = String(cust.mobile || '').replace(/\D/g, '');
                  const formattedMob = cleanMob.length === 10 ? `91${cleanMob}` : cleanMob;
                  if (!formattedMob) return;
                  const shop = settings.name || 'ABC Restaurant';
                  const templates = {
                    WELCOME: `Hello ${cust.name || 'Guest'}! 🙏 Thank you for dining with *${shop}*. We hope you enjoyed your meal!`,
                    THANK_YOU: `Thank you ${cust.name || 'Guest'} for visiting *${shop}*! 🙏 Looking forward to serving you again soon.`,
                    OFFERS: `Hi ${cust.name || 'Guest'}! 🏷️ Special offers are live at *${shop}* this week. Visit us for delicious restaurant specials!`,
                    BIRTHDAY: `🎂 Happy Birthday ${cust.name || 'Guest'}! Celebrate with a special meal at *${shop}*!`,
                    RE_ENGAGE: `We miss you at *${shop}*, ${cust.name || 'Guest'}! 🍛 Drop by soon for freshly prepared dishes.`
                  };
                  const msg = templates[type] || templates.WELCOME;
                  window.open(`https://wa.me/${formattedMob}?text=${encodeURIComponent(msg)}`, '_blank');
                }}
              />
            )}

            {/* Sub-view: Offers & Discounts */}
            {menuSubTab === 'offers' && (
              <OffersEngine 
                offers={offers}
                onSaveOffer={(newOff) => setOffers([newOff, ...offers])}
                onDeleteOffer={(offId) => setOffers(offers.filter(o => o.id !== offId))}
                onToggleOffer={(offId) => setOffers(offers.map(o => o.id === offId ? { ...o, isActive: !o.isActive } : o))}
              />
            )}

            {/* Sub-view: 15. Settings */}
            {menuSubTab === 'settings' && (
              <div className="settings-mgmt-subview">
                <div className="settings-editor-box">
                  <h3>Hotel Settings</h3>
                  
                  <div className="settings-fields-grid">
                    <div className="sfg-field sfg-span-2">
                      <label>Hotel Name</label>
                      <input 
                        type="text" 
                        value={settings.name || ''} 
                        onChange={e => setSettings({ ...settings, name: e.target.value })} 
                      />
                    </div>

                    <div className="sfg-field sfg-span-2">
                      <label>Tagline / Cuisine</label>
                      <input 
                        type="text" 
                        value={settings.tagline || ''} 
                        onChange={e => setSettings({ ...settings, tagline: e.target.value })} 
                      />
                    </div>

                    <div className="sfg-field">
                      <label>GST (%)</label>
                      <input 
                        type="number" 
                        value={settings.gst || 5} 
                        onChange={e => setSettings({ ...settings, gst: Number(e.target.value) || 0 })} 
                      />
                    </div>

                    <div className="sfg-field">
                      <label>Packing Fee (₹)</label>
                      <input 
                        type="number" 
                        value={settings.packagingCharge || 15} 
                        onChange={e => setSettings({ ...settings, packagingCharge: Number(e.target.value) || 0 })} 
                      />
                    </div>

                    <div className="sfg-field sfg-span-2">
                      <label>Helpline Phone</label>
                      <input 
                        type="tel" 
                        value={settings.phone || '9000000000'} 
                        onChange={e => setSettings({ ...settings, phone: e.target.value })} 
                      />
                    </div>

                    <div className="sfg-field sfg-span-2">
                      <label>Restaurant Address</label>
                      <input 
                        type="text" 
                        value={settings.address || '123 Demo Street, Demo City'} 
                        onChange={e => setSettings({ ...settings, address: e.target.value })} 
                      />
                    </div>

                    <div className="sfg-field sfg-span-2">
                      <label>Receipt Footer Note</label>
                      <input 
                        type="text" 
                        value={settings.footerNote || 'Thank you for dining with us! Visit again.'} 
                        onChange={e => setSettings({ ...settings, footerNote: e.target.value })} 
                      />
                    </div>
                  </div>

                  <button 
                    className="btn-save-settings-action"
                    onClick={() => {
                      localStorage.setItem('vrs_settings', JSON.stringify(settings));
                      alert("Settings saved successfully!");
                    }}
                  >
                    Save Settings
                  </button>
                </div>
              </div>
            )}

            {/* Sub-view: 14. Notifications & Live Alerts */}
            {menuSubTab === 'notifications' && (() => {
              const unresolvedCalls = tableRequests.filter(r => r.status !== 'Resolved');
              const lowStockAlerts = inventoryList.filter(i => i.stock <= i.minThreshold);
              const confirmedAlerts = orders.filter(o => o.status === 'Confirmed').slice(0, 8);
              const settledAlerts = orders.filter(o => o.status === 'Billed').slice(0, 5);
              const hasAnyAlerts = unresolvedCalls.length + lowStockAlerts.length + confirmedAlerts.length + settledAlerts.length > 0;

              return (
                <div className="notifications-mgmt-subview">
                  <div className="inv-top-bar" style={{ marginBottom: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#0F172A' }}>Alerts</h3>
                      <span style={{ background: '#F1F5F9', color: '#475569', padding: '2px 8px', borderRadius: 999, fontSize: '0.72rem', fontWeight: 700 }}>
                        {orders.filter(o => o.status !== 'Billed').length + lowStockCount + pendingRequestsCount}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="btn-add-inv-item"
                      onClick={() => alert("✅ All alerts marked as read!")}
                    >
                      ✓ Mark Read
                    </button>
                  </div>

                  <div className="invoices-summary-strip">
                    <div className="iss-box">
                      <span>Total Alerts</span>
                      <strong>{orders.filter(o => o.status !== 'Billed').length + lowStockCount + pendingRequestsCount}</strong>
                    </div>
                    <div className="iss-box">
                      <span>Active Orders</span>
                      <strong style={{ color: '#EA580C' }}>{orders.filter(o => o.status === 'Confirmed' || o.status === 'Pending').length}</strong>
                    </div>
                    <div className="iss-box">
                      <span>Low Stock</span>
                      <strong style={{ color: '#DC2626' }}>{lowStockCount}</strong>
                    </div>
                    <div className="iss-box">
                      <span>Table Calls</span>
                      <strong style={{ color: '#0284C7' }}>{pendingRequestsCount}</strong>
                    </div>
                  </div>

                  <div className="alerts-stream-container">
                    {!hasAnyAlerts && (
                      <div className="alert-empty-box">
                        All caught up — no pending alerts right now.
                      </div>
                    )}

                    {/* Table Service Calls */}
                    {unresolvedCalls.map(req => (
                      <div key={req.id} className="alert-card table-call">
                        <div className="ac-icon">🔔</div>
                        <div className="ac-body">
                          <h4>Table {cleanTableNumber(req.tableNumber)} • {req.type === 'CALL_WAITER' ? 'Waiter Call' : 'Bill Request'}</h4>
                          <p>Requested staff attention</p>
                          <small>{new Date(req.timestamp).toLocaleTimeString()}</small>
                        </div>
                        <button
                          type="button"
                          className="ac-btn"
                          onClick={() => { setActiveDownTab('order'); setOrderSubTab('assistance'); }}
                        >
                          View
                        </button>
                      </div>
                    ))}

                    {/* Low Stock Warnings */}
                    {lowStockAlerts.map(inv => (
                      <div key={inv.id} className="alert-card low-stock">
                        <div className="ac-icon">⚠️</div>
                        <div className="ac-body">
                          <h4>Low Stock: {inv.name}</h4>
                          <p>{inv.stock} {inv.unit} left (min {inv.minThreshold} {inv.unit})</p>
                          <small>{inv.category} • ₹{inv.costPrice}</small>
                        </div>
                        <button
                          type="button"
                          className="ac-btn warning"
                          onClick={() => setMenuSubTab('inventory')}
                        >
                          Restock
                        </button>
                      </div>
                    ))}

                    {/* Confirmed Orders Alerts */}
                    {confirmedAlerts.map(ord => (
                      <div key={ord.id} className="alert-card new-order">
                        <div className="ac-icon">🧾</div>
                        <div className="ac-body">
                          <h4>Order #{ord.id} • {ord.tokenNumber ? `Token #${ord.tokenNumber}` : `Table ${cleanTableNumber(ord.tableNumber)}`}</h4>
                          <p>₹{ord.netTotal || ord.total} • {ord.items?.map(i => `${i.quantity}x ${i.name}`).join(', ')}</p>
                          <small>{new Date(ord.timestamp || Date.now()).toLocaleTimeString()}</small>
                        </div>
                        <button
                          type="button"
                          className="ac-btn primary"
                          onClick={() => { setActiveDownTab('order'); setOrderSubTab('all-orders'); }}
                        >
                          Open
                        </button>
                      </div>
                    ))}

                    {/* Settled Payment Alerts */}
                    {settledAlerts.map(ord => (
                      <div key={ord.id} className="alert-card billed-alert">
                        <div className="ac-icon">✅</div>
                        <div className="ac-body">
                          <h4>Settled #{ord.id} • ₹{ord.netTotal || ord.total}</h4>
                          <p>{ord.paymentMethod || 'Cash'} • {ord.tokenNumber ? `Token #${ord.tokenNumber}` : `Table ${cleanTableNumber(ord.tableNumber)}`}</p>
                          <small>{new Date(ord.billedAt || ord.timestamp || Date.now()).toLocaleTimeString()}</small>
                        </div>
                        <button
                          type="button"
                          className="ac-btn success"
                          onClick={() => { setActiveDownTab('billing'); setBillingSubTab('bills'); }}
                        >
                          Bill
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* Sub-view: 16. Account, Profile & Security */}
            {menuSubTab === 'account' && (
              <div className="account-mgmt-subview">
                <div className="account-cards-grid">
                  {/* Profile Card */}
                  <div className="account-card profile-card">
                    <div className="acp-top">
                      <div className="acp-avatar">👨‍💼</div>
                      <div>
                        <h4>Admin Account</h4>
                        <span className="smc-role-tag">Owner / Head Cashier</span>
                      </div>
                    </div>

                    <div className="acp-list">
                      <div className="acp-row"><span>Restaurant</span><strong>{settings.name || 'ABC Restaurant'}</strong></div>
                      <div className="acp-row"><span>Phone</span><strong>{settings.phone || '+91 90000 00000'}</strong></div>
                      <div className="acp-row"><span>Location</span><strong>{settings.address || '123 Demo Street, Demo City'}</strong></div>
                      <div className="acp-row"><span>GSTIN</span><strong>33AAAAA0000A1Z5</strong></div>
                      <div className="acp-row"><span>Terminal</span><strong style={{ color: '#16A34A' }}>Online • POS #01</strong></div>
                    </div>
                  </div>

                  {/* Change Password Card */}
                  <div className="account-card security-card">
                    <h4>Change Password</h4>

                    <form onSubmit={(e) => {
                      e.preventDefault();
                      const currentP = e.target.currentPass.value;
                      const newP = e.target.newPass.value;
                      const confirmP = e.target.confirmPass.value;
                      if (currentP !== 'vrs2024') {
                        alert("Current password is incorrect! Default password is 'vrs2024'.");
                        return;
                      }
                      if (newP.length < 4) {
                        alert("New password must be at least 4 characters.");
                        return;
                      }
                      if (newP !== confirmP) {
                        alert("New passwords do not match!");
                        return;
                      }
                      alert("✅ Admin password updated successfully! Please use your new password next time you login.");
                      e.target.reset();
                    }}>
                      <div className="sfg-field" style={{ marginBottom: 10 }}>
                        <label>Current Password</label>
                        <input type="password" name="currentPass" placeholder="Current password" required />
                      </div>
                      <div className="sfg-field" style={{ marginBottom: 10 }}>
                        <label>New Password</label>
                        <input type="password" name="newPass" placeholder="New password" required />
                      </div>
                      <div className="sfg-field" style={{ marginBottom: 14 }}>
                        <label>Confirm Password</label>
                        <input type="password" name="confirmPass" placeholder="Re-enter password" required />
                      </div>
                      <button type="submit" className="btn-save-settings-action" style={{ width: '100%' }}>
                        Update Password
                      </button>
                    </form>
                  </div>

                  {/* Backup & System Snapshot */}
                  <div className="account-card backup-card">
                    <h4>Data Backup</h4>
                    <p style={{ fontSize: '0.78rem', color: '#64748B', margin: '0 0 12px' }}>
                      Export orders, menu, closing records, inventory, staff &amp; customers.
                    </p>
                    <button 
                      type="button" 
                      className="btn-tbl-action"
                      style={{ width: '100%', padding: '11px', background: '#0284C7', color: 'white', borderRadius: '11px', fontWeight: 800, fontSize: '0.84rem' }}
                      onClick={() => {
                        const backupData = {
                          exportedAt: new Date().toISOString(),
                          version: "ABC_ERP_2026",
                          settings,
                          orders,
                          menu,
                          expenses,
                          staffList,
                          inventoryList,
                          purchaseList,
                          customers
                        };
                        const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `ABC_Restaurant_Full_Backup_${new Date().toISOString().slice(0, 10)}.json`;
                        a.click();
                        alert("✅ Complete ERP data backup snapshot exported successfully!");
                      }}
                    >
                      Download Full Backup (.json)
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        </main>
      </div>

      {/* ========================================================= */}
      {/* 📱 FIXED BOTTOM DOWNBAR NAVIGATION (Home, Order, Billing, Report, Menu) */}
      {/* ========================================================= */}
      <nav className="admin-bottom-downbar">
        {/* 1. Home */}
        <button 
          className={`abd-item ${activeDownTab === 'home' ? 'active' : ''}`}
          onClick={() => setActiveDownTab('home')}
        >
          <HomeIcon size={20} />
          <span>Home</span>
          {pendingRequestsCount > 0 && <span className="abd-badge-dot" />}
        </button>

        {/* 2. Order */}
        <button 
          className={`abd-item ${activeDownTab === 'order' ? 'active' : ''}`}
          onClick={() => {
            setActiveDownTab('order');
            setOrderSubTab('all-orders');
          }}
        >
          <ShoppingBag size={20} />
          <span>Order</span>
          {activeOrdersCount > 0 && (
            <span className="abd-counter-pill">{activeOrdersCount}</span>
          )}
        </button>

        {/* 3. Edit Price (Replaces Billing in downbar; updates reflect in all pages) */}
        <button 
          type="button"
          className={`abd-item ${activeDownTab === 'edit-price' ? 'active' : ''}`}
          onClick={() => setActiveDownTab('edit-price')}
          title="Edit Menu Item Prices"
        >
          <Edit2 size={20} />
          <span>Edit Price</span>
        </button>

        {/* 4. Report */}
        <button 
          className={`abd-item ${activeDownTab === 'report' ? 'active' : ''}`}
          onClick={() => {
            setActiveDownTab('report');
            setReportSubTab('reports');
          }}
        >
          <BarChart3 size={20} />
          <span>Report</span>
        </button>

        {/* 5. Billing (Create Bill, Bills, Payments; full 16-module menu stays on top-left ☰) */}
        <button 
          type="button"
          className={`abd-item ${activeDownTab === 'billing' ? 'active' : ''}`}
          onClick={() => {
            setActiveDownTab('billing');
            setBillingSubTab('bills');
          }}
          title="Bills & Payments"
        >
          <Receipt size={20} />
          <span>Billing</span>
        </button>
      </nav>

      {/* ========================================================= */}
      {/* 🖨️ THERMAL RECEIPT (Print Only) */}
      {/* ========================================================= */}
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
            <p><strong>Date:</strong> {new Date().toLocaleString()}</p>
            <hr />
          </div>
          <table className="receipt-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {printingOrder.items?.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>₹{item.price}</td>
                  <td>₹{item.price * item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <hr />
          <div className="receipt-totals">
            <div className="row"><span>Subtotal</span><span>₹{printingOrder.subtotal || printingOrder.total}</span></div>
            {printingOrder.packagingCharge > 0 && <div className="row"><span>Packaging</span><span>+₹{printingOrder.packagingCharge}</span></div>}
            {printingOrder.deliveryFee > 0 && <div className="row"><span>Delivery Fee</span><span>+₹{printingOrder.deliveryFee}</span></div>}
            <div className="row"><span>GST ({settings.gst}%)</span><span>₹{Math.round(((printingOrder.subtotal || printingOrder.total) * (settings.gst || 5)) / 100)}</span></div>
            <div className="row grand"><span>NET TOTAL</span><span>₹{printingOrder.netTotal || printingOrder.total}</span></div>
            <div className="row"><span>Payment</span><span>{printingOrder.paymentMethod || 'Cash'}</span></div>
          </div>
          <div className="receipt-footer">
            <p>{settings.footerNote || 'Thank you for dining with us! Visit again.'}</p>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 🎨 ADMIN CONSOLE COMPONENT STYLES */}
      {/* ========================================================= */}
      <style>{`
        .admin-console-layout {
          min-height: 100vh;
          width: 100%;
          max-width: 100%;
          overflow-x: clip;
          background: #F8FAFC;
          color: #0F172A;
          font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          padding-bottom: 84px;
          box-sizing: border-box;
        }

        .admin-console-layout h1,
        .admin-console-layout h2,
        .admin-console-layout h3,
        .admin-console-layout h4 {
          font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          letter-spacing: -0.01em;
        }

        /* Top Header */
        .admin-top-bar {
          background: #FFFFFF;
          border-bottom: 1px solid #E2E8F0;
          padding: 12px 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 2px 10px rgba(0,0,0,0.02);
          width: 100%;
          box-sizing: border-box;
        }

        .atb-left {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          flex: 1;
        }

        .dhaba-logo-icon {
          width: 38px;
          height: 38px;
          border-radius: 12px;
          background: #FFF7ED;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #FFEDD5;
          flex-shrink: 0;
        }

        .atb-brand-text {
          min-width: 0;
          flex: 1;
        }

        .atb-brand-name {
          font-size: 1.1rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0;
          line-height: 1.2;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .atb-portal-subtitle {
          font-size: 0.72rem;
          color: #64748B;
          display: block;
          line-height: 1.25;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .atb-right {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .atb-icon-action-btn {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          position: relative;
          color: #334155;
          flex-shrink: 0;
        }

        .atb-badge-alert {
          position: absolute;
          top: -4px;
          right: -4px;
          background: #DC2626;
          color: white;
          font-size: 0.65rem;
          font-weight: 800;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .atb-waiter-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          height: 38px;
          padding: 0 14px;
          border-radius: 50px;
          background: #FFF7ED;
          border: 1px solid #FFEDD5;
          color: #EA580C;
          font-weight: 700;
          font-size: 0.8rem;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          transition: all 0.15s;
        }

        .atb-waiter-btn:hover {
          background: #FFEDD5;
        }

        .atb-logout-btn {
          background: #FFF1F2;
          color: #E11D48;
          border: 1px solid #FFE4E6;
          height: 38px;
          padding: 0 14px;
          border-radius: 10px;
          font-size: 0.82rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .atb-sidebar-toggle-btn {
          width: 38px;
          height: 38px;
          border-radius: 12px;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #0F172A;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
          transition: all 0.15s;
          flex-shrink: 0;
        }

        .atb-sidebar-toggle-btn:hover {
          background: #FFF7ED;
          color: #EA580C;
          border-color: #FDBA74;
        }

        .atb-sidebar-toggle-btn:active {
          transform: scale(0.95);
        }

        @media (max-width: 640px) {
          .admin-top-bar {
            padding: 10px 12px;
            gap: 8px;
          }

          .atb-left {
            gap: 8px;
          }

          .atb-sidebar-toggle-btn {
            width: 34px;
            height: 34px;
            border-radius: 10px;
          }

          .dhaba-logo-icon {
            display: none;
          }

          .atb-brand-name {
            font-size: 0.92rem;
          }

          .atb-portal-subtitle {
            display: none;
          }

          .atb-right {
            gap: 5px;
          }

          .atb-icon-action-btn.print-quick {
            display: none;
          }

          .atb-icon-action-btn {
            width: 34px;
            height: 34px;
            border-radius: 9px;
          }

          .atb-waiter-btn {
            height: 34px;
            padding: 0 10px;
            font-size: 0.74rem;
            gap: 4px;
          }

          .atb-waiter-suffix {
            display: none;
          }

          .atb-logout-btn {
            width: 34px;
            height: 34px;
            padding: 0;
            border-radius: 9px;
          }

          .atb-logout-label {
            display: none;
          }
        }

        /* Main Viewport */
        .admin-main-viewport {
          padding: 16px 20px;
          max-width: 1400px;
          width: 100%;
          margin: 0 auto;
          box-sizing: border-box;
        }

        @media (max-width: 640px) {
          .admin-main-viewport {
            padding: 12px;
          }
        }

        /* Sub Module Nav Pills */
        .sub-module-nav-pills {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 10px;
          margin-bottom: 12px;
          scrollbar-width: none;
        }

        .sub-module-nav-pills::-webkit-scrollbar {
          display: none;
        }

        .smn-pill {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          padding: 7px 13px;
          border-radius: 50px;
          font-size: 0.78rem;
          font-weight: 700;
          color: #475569;
          white-space: nowrap;
          display: flex;
          align-items: center;
          gap: 5px;
          cursor: pointer;
          flex-shrink: 0;
          transition: all 0.2s;
        }

        .smn-pill.active {
          background: #0F172A;
          color: #FFFFFF;
          border-color: #0F172A;
        }

        /* Dashboard View */
        .dashboard-hero-metric-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 14px;
        }

        .dhmb-title-col {
          min-width: 0;
          flex: 1;
        }

        .dashboard-hero-metric-bar h2 {
          font-size: 1.25rem;
          font-weight: 700;
          margin: 0 0 2px;
          color: #0F172A;
        }

        .dashboard-hero-metric-bar p {
          font-size: 0.8rem;
          color: #64748B;
          margin: 0;
        }

        .dhaba-live-clock {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          padding: 6px 12px;
          border-radius: 50px;
          font-size: 0.78rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          white-space: nowrap;
          flex-shrink: 0;
          color: #0F172A;
          font-variant-numeric: tabular-nums;
        }

        .kpi-cards-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 12px;
          margin-bottom: 14px;
        }

        @media (max-width: 900px) {
          .kpi-cards-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }
        }

        .kpi-card {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 14px 16px;
          border: 1px solid #E2E8F0;
          box-shadow: 0 2px 10px rgba(15, 23, 42, 0.03);
          cursor: pointer;
          transition: transform 0.15s, border-color 0.15s;
          min-width: 0;
        }

        .kpi-card:hover {
          transform: translateY(-1px);
          border-color: #CBD5E1;
        }

        .kpi-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 6px;
          margin-bottom: 8px;
          font-size: 0.76rem;
          font-weight: 600;
          color: #64748B;
        }

        .kpi-icon-chip {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .kpi-icon-chip.green { background: #DCFCE7; color: #16A34A; }
        .kpi-icon-chip.orange { background: #FFF7ED; color: #EA580C; }
        .kpi-icon-chip.blue { background: #E0F2FE; color: #0284C7; }
        .kpi-icon-chip.purple { background: #F3E8FF; color: #7C3AED; }

        .kpi-card h3 {
          font-size: 1.45rem;
          font-weight: 800;
          margin: 0 0 2px;
          color: #0F172A;
          font-variant-numeric: tabular-nums;
          line-height: 1.2;
        }

        .kpi-card small {
          display: block;
          font-size: 0.7rem;
          color: #64748B;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .dashboard-quick-actions-strip {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 10px;
          margin-bottom: 16px;
        }

        @media (max-width: 720px) {
          .dashboard-quick-actions-strip {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
          }
        }

        .dqa-btn {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          padding: 11px 12px;
          border-radius: 14px;
          font-size: 0.82rem;
          font-weight: 700;
          color: #1E293B;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          white-space: nowrap;
          transition: all 0.15s;
          box-shadow: 0 2px 6px rgba(15, 23, 42, 0.02);
        }

        .dqa-btn.primary {
          background: #EA580C;
          border-color: #EA580C;
          color: #FFFFFF;
          box-shadow: 0 4px 12px rgba(234, 88, 12, 0.25);
        }

        .dqa-btn.primary:hover {
          background: #C2410C;
          border-color: #C2410C;
          color: #FFFFFF;
        }

        .dqa-btn:hover {
          border-color: #EA580C;
          color: #EA580C;
        }

        .dashboard-dual-columns {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 20px;
        }

        @media (max-width: 900px) {
          .dashboard-dual-columns {
            grid-template-columns: 1fr;
          }
        }

        .dash-box {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 20px;
          border: 1px solid #E2E8F0;
          box-shadow: 0 4px 16px rgba(0,0,0,0.02);
        }

        .dash-box-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }

        .dash-box-header h3 {
          font-size: 1.05rem;
          font-weight: 800;
          margin: 0;
        }

        .link-text-btn {
          background: none;
          border: none;
          color: #EA580C;
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
        }

        .recent-orders-stream {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .stream-order-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          padding: 12px;
          background: #F8FAFC;
          border-radius: 14px;
          border: 1px solid #F1F5F9;
          cursor: pointer;
        }

        .sor-left {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          flex: 1;
        }

        .sor-text-col {
          min-width: 0;
          flex: 1;
        }

        .sor-badge {
          background: #0F172A;
          color: white;
          font-size: 0.72rem;
          font-weight: 800;
          padding: 5px 9px;
          border-radius: 8px;
          flex-shrink: 0;
        }

        .sor-left strong {
          font-size: 0.85rem;
          display: block;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .sor-left p {
          font-size: 0.72rem;
          color: #64748B;
          margin: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .sor-right {
          text-align: right;
          flex-shrink: 0;
        }

        .sor-right strong {
          display: block;
          font-size: 0.95rem;
          color: #0F172A;
        }

        .sor-status {
          font-size: 0.68rem;
          font-weight: 800;
          padding: 2px 8px;
          border-radius: 4px;
        }

        .sor-status.confirmed { background: #DCFCE7; color: #15803D; }
        .sor-status.pending { background: #FEF3C7; color: #B45309; }
        .sor-status.ready { background: #DBEAFE; color: #1D4ED8; }
        .sor-status.billed { background: #F1F5F9; color: #475569; }

        /* Alerts feed */
        .alerts-feed-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 14px;
        }

        .alert-item-card {
          padding: 10px 14px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.82rem;
          color: #0F172A;
          cursor: pointer;
        }

        .alert-item-card.urgent { background: #FEF2F2; border: 1px solid #FECACA; }
        .alert-item-card.warning { background: #FFFBEB; border: 1px solid #FDE68A; }
        .alert-item-card.info { background: #EFF6FF; border: 1px solid #BFDBFE; }

        .btn-resolve-shortcut {
          margin-left: auto;
          background: #FFFFFF;
          border: 1px solid #CBD5E1;
          padding: 4px 12px;
          border-radius: 50px;
          font-size: 0.72rem;
          font-weight: 700;
          color: #0F172A;
          cursor: pointer;
          flex-shrink: 0;
        }

        /* Order Management Pipeline */
        .order-pipeline-filter-bar {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
        }

        .opfb-search-box {
          flex: 1;
          min-width: 0;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 12px;
          padding: 0 12px;
          height: 40px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .opfb-search-box input {
          border: none;
          outline: none;
          background: transparent;
          width: 100%;
          min-width: 0;
          font-size: 0.84rem;
          color: #0F172A;
        }

        .opfb-clear-btn {
          background: #F1F5F9;
          border: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #64748B;
          flex-shrink: 0;
        }

        .opfb-stage-select {
          height: 40px;
          padding: 0 10px;
          border-radius: 12px;
          border: 1px solid #E2E8F0;
          background: #FFFFFF;
          color: #334155;
          font-family: inherit;
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
          outline: none;
          flex-shrink: 0;
        }

        .opfb-stage-select.active {
          border-color: #EA580C;
          background: #FFF7ED;
          color: #EA580C;
        }

        .empty-orders-state {
          grid-column: 1 / -1;
          background: #FFFFFF;
          border: 1.5px dashed #E2E8F0;
          border-radius: 18px;
          padding: 36px 20px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }

        .empty-orders-state h3 {
          font-size: 1rem;
          font-weight: 700;
          color: #0F172A;
          margin: 4px 0 0;
        }

        .empty-orders-state p {
          font-size: 0.82rem;
          color: #64748B;
          margin: 0;
        }

        .orders-cards-responsive-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
          gap: 12px;
        }

        .order-card-tile {
          background: #FFFFFF;
          border-radius: 14px;
          padding: 12px 14px;
          border: 1px solid #E2E8F0;
          box-shadow: 0 1px 4px rgba(15, 23, 42, 0.02);
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .oct-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        }

        .oct-title-group {
          display: flex;
          align-items: baseline;
          gap: 6px;
          min-width: 0;
        }

        .oct-table-badge {
          font-size: 0.98rem;
          font-weight: 700;
          color: #0F172A;
        }

        .oct-order-id {
          font-size: 0.74rem;
          color: #64748B;
          font-weight: 500;
        }

        .oct-right-meta {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .oct-status-tag {
          font-size: 0.68rem;
          font-weight: 700;
          padding: 3px 9px;
          border-radius: 50px;
          flex-shrink: 0;
        }

        .oct-status-tag.confirmed { background: #DCFCE7; color: #15803D; }
        .oct-status-tag.pending { background: #FEF3C7; color: #B45309; }
        .oct-status-tag.kitchen { background: #FFEDD5; color: #C2410C; }
        .oct-status-tag.ready { background: #DBEAFE; color: #1E40AF; }
        .oct-status-tag.billed { background: #F1F5F9; color: #475569; }

        .oct-net-price {
          font-size: 1rem;
          font-weight: 800;
          color: #0F172A;
          font-variant-numeric: tabular-nums;
        }

        .oct-cust-row {
          font-size: 0.74rem;
          color: #64748B;
        }

        .oct-items-list {
          border-top: 1px solid #F1F5F9;
          padding-top: 7px;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .oct-item-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          color: #334155;
        }

        .oct-actions-bar {
          display: flex;
          gap: 8px;
          margin-top: 2px;
        }

        .btn-stg {
          flex: 1;
          height: 36px;
          padding: 0 12px;
          border-radius: 10px;
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
          border: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          white-space: nowrap;
        }

        .btn-bill-action {
          background: #EA580C;
          color: white;
        }
        .btn-bill-action:hover {
          background: #C2410C;
        }

        .btn-bill-done {
          background: #DCFCE7;
          color: #16A34A;
          border: 1px solid #86EFAC;
        }
        .btn-bill-done:hover {
          background: #BBF7D0;
        }

        .btn-wa {
          background: #22C55E;
          color: white;
        }
        .btn-wa:hover {
          background: #16A34A;
        }

        /* POS Quick Bill View */
        .create-bill-pos-container {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 20px;
        }

        @media (max-width: 900px) {
          .create-bill-pos-container {
            grid-template-columns: 1fr;
          }
        }

        .cbp-left-menu {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 20px;
          border: 1px solid #E2E8F0;
        }

        .cbp-search {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 12px;
          padding: 0 12px;
          height: 42px;
          margin-bottom: 16px;
        }

        .cbp-search input {
          border: none;
          outline: none;
          background: transparent;
          width: 100%;
        }

        .cbp-menu-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: 10px;
          max-height: 520px;
          overflow-y: auto;
        }

        .cbp-menu-item-tile {
          background: #FAFAFC;
          border: 1px solid #F1F5F9;
          border-radius: 14px;
          padding: 12px;
          cursor: pointer;
          transition: all 0.15s;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 80px;
        }

        .cbp-menu-item-tile:hover {
          border-color: #EA580C;
          background: #FFF7ED;
        }

        .cmit-name {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
        }

        .cmit-price-qty {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 8px;
          font-size: 0.85rem;
          font-weight: 800;
        }

        .cmit-qty-badge {
          background: #EA580C;
          color: white;
          padding: 2px 8px;
          border-radius: 50px;
          font-size: 0.72rem;
        }

        .cbp-right-invoice-card {
          background: #FFFFFF;
          border-radius: 20px;
          padding: 20px;
          border: 1px solid #E2E8F0;
          display: flex;
          flex-direction: column;
        }

        .cbp-meta-inputs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin: 14px 0;
        }

        .cbp-meta-inputs label {
          display: block;
          font-size: 0.75rem;
          font-weight: 700;
          color: #64748B;
          margin-bottom: 4px;
        }

        .cbp-meta-inputs input {
          width: 100%;
          box-sizing: border-box;
          padding: 8px 10px;
          border-radius: 8px;
          border: 1px solid #CBD5E1;
        }

        .cbp-selected-items-list {
          flex: 1;
          max-height: 220px;
          overflow-y: auto;
          background: #F8FAFC;
          border-radius: 12px;
          padding: 12px;
          margin-bottom: 14px;
        }

        .cbp-bill-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
          margin-bottom: 8px;
        }

        .cbr-qty-stepper {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .cbr-qty-stepper button {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          border: 1px solid #CBD5E1;
          background: white;
          cursor: pointer;
        }

        .cbp-calc-box {
          border-top: 1px dashed #CBD5E1;
          padding-top: 10px;
          margin-bottom: 14px;
        }

        .calc-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          margin-bottom: 4px;
        }

        .calc-row.grand-total {
          font-size: 1.15rem;
          font-weight: 800;
          color: #0F172A;
          border-top: 1px solid #E2E8F0;
          padding-top: 6px;
          margin-top: 6px;
        }

        .cbp-payment-tabs {
          display: flex;
          gap: 8px;
          margin-bottom: 14px;
        }

        .pm-btn {
          flex: 1;
          padding: 10px;
          border-radius: 10px;
          border: 1px solid #CBD5E1;
          background: #F8FAFC;
          font-size: 0.82rem;
          font-weight: 700;
          cursor: pointer;
        }

        .pm-btn.active {
          background: #0F172A;
          color: white;
          border-color: #0F172A;
        }

        .btn-generate-bill-print {
          width: 100%;
          background: #EA580C;
          color: white;
          border: none;
          padding: 14px;
          border-radius: 12px;
          font-size: 0.95rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
        }

        /* Modern Admin Tables */
        .modern-admin-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.85rem;
        }

        .modern-admin-table th {
          text-align: left;
          padding: 12px;
          background: #F8FAFC;
          color: #64748B;
          font-weight: 700;
          border-bottom: 1px solid #E2E8F0;
        }

        .modern-admin-table td {
          padding: 12px;
          border-bottom: 1px solid #F1F5F9;
          color: #1E293B;
        }

        .invoices-summary-strip {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px;
          margin-bottom: 12px;
        }

        @media (min-width: 768px) {
          .invoices-summary-strip {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }

        .iss-box {
          background: #FFFFFF;
          padding: 10px 12px;
          border-radius: 12px;
          border: 1px solid #E2E8F0;
          min-width: 0;
        }

        .iss-box span {
          display: block;
          font-size: 0.7rem;
          font-weight: 700;
          color: #64748B;
          margin-bottom: 2px;
        }

        .iss-box strong {
          font-size: 1.15rem;
          font-weight: 800;
          font-variant-numeric: tabular-nums;
        }

        .invoices-table-card,
        .purchase-table-card,
        .inv-table-card,
        .menu-items-table-card,
        .payments-log-table-box {
          background: #FFFFFF;
          border-radius: 20px;
          border: 1px solid #E2E8F0;
          overflow-x: auto;
        }

        .pay-method-badge {
          background: #F1F5F9;
          color: #334155;
          padding: 2px 7px;
          border-radius: 6px;
          font-size: 0.72rem;
          font-weight: 700;
          white-space: nowrap;
        }

        .bill-empty-box {
          background: #FFFFFF;
          border: 1px dashed #CBD5E1;
          border-radius: 14px;
          padding: 24px 16px;
          text-align: center;
          font-size: 0.84rem;
          font-weight: 600;
          color: #64748B;
        }

        .bill-cards-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .bill-mobile-card {
          background: #FFFFFF;
          border: 1px solid #EEF2F6;
          border-radius: 14px;
          padding: 13px 14px;
          box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .bmc-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        }

        .bmc-title-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
          min-width: 0;
        }

        .bmc-title-wrap strong {
          font-size: 0.96rem;
          font-weight: 800;
          color: #0F172A;
        }

        .bmc-id {
          font-size: 0.74rem;
          font-weight: 700;
          color: #64748B;
        }

        .bmc-mid {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        }

        .bmc-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 5px;
          font-size: 0.75rem;
          color: #64748B;
          font-weight: 600;
          min-width: 0;
        }

        .bmc-amount {
          font-size: 1.08rem;
          font-weight: 800;
          color: #0F172A;
          white-space: nowrap;
          flex-shrink: 0;
          font-variant-numeric: tabular-nums;
        }

        .bmc-actions {
          display: flex;
          gap: 8px;
          padding-top: 4px;
          border-top: 1px solid #F1F5F9;
        }

        .bmc-btn {
          flex: 1;
          height: 34px;
          border-radius: 9px;
          border: 1px solid #E2E8F0;
          background: #F8FAFC;
          color: #334155;
          font-size: 0.78rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          cursor: pointer;
          white-space: nowrap;
        }

        .bmc-btn.wa {
          background: #ECFDF5;
          border-color: #A7F3D0;
          color: #15803D;
        }

        .bmc-btn.settle {
          background: #EA580C;
          border-color: #EA580C;
          color: #FFFFFF;
        }

        .pay-method-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 8px;
        }

        .pm-stat-card {
          background: #FFFFFF;
          border: 1px solid #EEF2F6;
          border-radius: 12px;
          padding: 10px;
          min-width: 0;
        }

        .pmsc-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 4px;
          margin-bottom: 4px;
        }

        .pmsc-header span {
          font-size: 0.7rem;
          font-weight: 700;
          color: #64748B;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .pm-stat-card h3 {
          font-size: 1.05rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0;
          font-variant-numeric: tabular-nums;
        }

        .pm-stat-card p {
          font-size: 0.66rem;
          color: #94A3B8;
          margin: 2px 0 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .payments-log-card {
          background: #FFFFFF;
          border: 1px solid #EEF2F6;
          border-radius: 14px;
          padding: 14px;
          margin-top: 12px;
        }

        .payments-log-card h4 {
          font-size: 0.92rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0 0 10px;
        }

        .pay-log-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .pay-log-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          background: #F8FAFC;
          border: 1px solid #EEF2F6;
          border-radius: 10px;
        }

        .pll-left {
          min-width: 0;
        }

        .pll-top {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .pll-top strong {
          font-size: 0.86rem;
          font-weight: 800;
          color: #0F172A;
        }

        .pll-sub {
          display: block;
          font-size: 0.72rem;
          color: #64748B;
          margin-top: 2px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .pll-right {
          text-align: right;
          flex-shrink: 0;
        }

        .pll-right .pay-status-badge {
          display: block;
          margin-top: 2px;
          font-size: 0.7rem;
          font-weight: 700;
          color: #16A34A;
        }

        .tbl-btn-actions {
          display: flex;
          gap: 6px;
        }

        .btn-tbl-action {
          padding: 5px 10px;
          border-radius: 6px;
          border: 1px solid #CBD5E1;
          background: white;
          cursor: pointer;
          font-size: 0.75rem;
          font-weight: 700;
        }

        .btn-tbl-action.settle { background: #DCFCE7; color: #15803D; border-color: #86EFAC; }
        .btn-tbl-action.delete { background: #FEE2E2; color: #DC2626; border-color: #FCA5A5; }

        /* 12. Daily Closing Card */
        .daily-closing-card {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 16px;
          border: 1px solid #E2E8F0;
          max-width: 650px;
          margin: 0 auto;
        }

        .dcc-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          border-bottom: 1px solid #EEF2F6;
          padding-bottom: 10px;
          margin-bottom: 12px;
        }

        .dcc-header h2 {
          font-size: 1.05rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0;
        }

        .dcc-date-pill {
          font-size: 0.72rem;
          font-weight: 700;
          color: #64748B;
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          padding: 4px 8px;
          border-radius: 999px;
          white-space: nowrap;
        }

        .dcc-breakdown-table {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 14px;
        }

        .dcc-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          font-size: 0.86rem;
          color: #334155;
        }

        .dcc-row > span {
          min-width: 0;
          font-weight: 600;
        }

        .dcc-row > strong {
          white-space: nowrap;
          flex-shrink: 0;
          font-weight: 800;
          color: #0F172A;
          font-variant-numeric: tabular-nums;
        }

        .dcc-edit-input {
          display: flex;
          align-items: center;
          gap: 4px;
          flex-shrink: 0;
        }

        .dcc-edit-input input {
          width: 86px;
          padding: 5px 8px;
          border-radius: 8px;
          border: 1.5px solid #CBD5E1;
          font-weight: 800;
          font-size: 0.86rem;
          text-align: right;
          font-variant-numeric: tabular-nums;
        }

        .dcc-divider {
          border-top: 1px dashed #CBD5E1;
          margin: 4px 0;
        }

        .dcc-row.net-total-row {
          background: #F8FAFC;
          padding: 12px;
          border-radius: 12px;
          border: 1px solid #EEF2F6;
        }

        .dcc-net-label {
          min-width: 0;
        }

        .dcc-net-label strong {
          display: block;
          font-size: 0.88rem;
          font-weight: 800;
          color: #0F172A;
        }

        .dcc-net-label small {
          display: block;
          font-size: 0.7rem;
          color: #64748B;
          margin-top: 2px;
        }

        .grand-cash-amount {
          font-size: 1.25rem;
          font-weight: 800;
          color: #0284C7;
          white-space: nowrap;
          flex-shrink: 0;
          font-variant-numeric: tabular-nums;
        }

        .btn-finalize-day {
          width: 100%;
          background: #16A34A;
          color: white;
          border: none;
          padding: 12px 14px;
          border-radius: 12px;
          font-size: 0.9rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          cursor: pointer;
        }

        /* 07 & 09: Staff and Inventory */
        .staff-mode-pills {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          margin-bottom: 10px;
        }

        .staff-tabs-left {
          display: flex;
          align-items: center;
          gap: 6px;
          min-width: 0;
        }

        .staff-tabs-left .smn-pill {
          padding: 6px 10px;
          font-size: 0.76rem;
        }

        .staff-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
          gap: 10px;
        }

        .staff-member-card {
          background: #FFFFFF;
          border-radius: 14px;
          padding: 13px 14px;
          border: 1px solid #EEF2F6;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
        }

        .smc-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 10px;
        }

        .smc-avatar {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: #FFF7ED;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .smc-title-col {
          flex: 1;
          min-width: 0;
        }

        .smc-header h4 {
          margin: 0 0 2px;
          font-size: 0.94rem;
          font-weight: 800;
          color: #0F172A;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .smc-badges {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .smc-role-tag {
          font-size: 0.68rem;
          font-weight: 800;
          color: #EA580C;
          background: #FFF7ED;
          padding: 2px 7px;
          border-radius: 5px;
        }

        .smc-status.active {
          color: #16A34A;
          font-weight: 700;
          font-size: 0.72rem;
        }

        .smc-pay-pill {
          font-size: 0.68rem;
          font-weight: 800;
          padding: 3px 8px;
          border-radius: 999px;
          flex-shrink: 0;
        }

        .smc-pay-pill.paid {
          background: #DCFCE7;
          color: #166534;
        }

        .smc-pay-pill.pending {
          background: #FEF3C7;
          color: #92400E;
        }

        .smc-meta-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px 10px;
          background: #F8FAFC;
          border: 1px solid #EEF2F6;
          border-radius: 10px;
          padding: 9px 10px;
        }

        .smc-meta-item {
          min-width: 0;
          text-decoration: none;
        }

        .smc-meta-item span {
          display: block;
          font-size: 0.66rem;
          font-weight: 600;
          color: #64748B;
        }

        .smc-meta-item strong {
          display: block;
          font-size: 0.78rem;
          font-weight: 700;
          color: #0F172A;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          font-variant-numeric: tabular-nums;
        }

        .smc-phone-link strong {
          color: #0284C7;
        }

        .salary-kpi-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 8px;
          margin-bottom: 12px;
        }

        .salary-kpi-box {
          background: #FFFFFF;
          border: 1px solid #EEF2F6;
          border-radius: 12px;
          padding: 10px;
          min-width: 0;
        }

        .salary-kpi-box span {
          display: block;
          font-size: 0.66rem;
          font-weight: 700;
          color: #64748B;
          text-transform: uppercase;
        }

        .salary-kpi-box strong {
          display: block;
          font-size: 0.98rem;
          font-weight: 800;
          color: #0F172A;
          margin-top: 2px;
          font-variant-numeric: tabular-nums;
        }

        .salary-kpi-box.paid strong { color: #16A34A; }
        .salary-kpi-box.due strong { color: #EA580C; }

        .salary-cards-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .salary-mobile-card {
          background: #FFFFFF;
          border: 1px solid #EEF2F6;
          border-radius: 12px;
          padding: 12px 14px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .sal-card-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 8px;
        }

        .sal-card-top strong {
          font-size: 0.92rem;
          font-weight: 800;
          color: #0F172A;
        }

        .sal-sub-meta {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-top: 3px;
          font-size: 0.72rem;
          color: #64748B;
        }

        .sal-net-col {
          text-align: right;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 3px;
        }

        .sal-net-amt {
          font-size: 1rem;
          font-weight: 800;
          color: #0F172A;
          font-variant-numeric: tabular-nums;
        }

        .sal-card-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          padding-top: 6px;
          border-top: 1px solid #F1F5F9;
        }

        .sal-breakup {
          font-size: 0.74rem;
          color: #64748B;
          font-weight: 600;
        }

        .sal-done-txt {
          font-size: 0.74rem;
          color: #16A34A;
          font-weight: 800;
        }

        .inv-top-bar,
        .menu-mgmt-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 12px;
        }

        .inv-top-bar h3 {
          font-size: 1.05rem;
          font-weight: 800;
          margin: 0 0 2px;
          color: #0F172A;
        }

        .inv-top-bar p {
          font-size: 0.76rem;
          color: #64748B;
          margin: 0;
        }

        .btn-add-new-dish,
        .btn-add-inv-item {
          background: #0F172A;
          color: white;
          border: none;
          padding: 8px 13px;
          border-radius: 10px;
          font-size: 0.78rem;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          white-space: nowrap;
          flex-shrink: 0;
          cursor: pointer;
        }

        .inv-compact-table th,
        .inv-compact-table td {
          padding: 10px 11px;
        }

        .inv-item-name {
          font-size: 0.84rem;
          font-weight: 700;
          color: #0F172A;
        }

        .inv-low-tag {
          display: inline-block;
          margin-left: 6px;
          padding: 1px 6px;
          border-radius: 999px;
          background: #FEE2E2;
          color: #DC2626;
          font-size: 0.65rem;
          font-weight: 800;
          vertical-align: middle;
        }

        .inv-stock-val {
          font-weight: 800;
          font-size: 0.84rem;
          color: #0F172A;
          white-space: nowrap;
          font-variant-numeric: tabular-nums;
        }

        .inv-stock-val.low {
          color: #DC2626;
        }

        .inv-adjust-btns {
          display: inline-flex;
          gap: 5px;
          justify-content: flex-end;
        }

        .inv-adjust-btns button {
          padding: 5px 9px;
          border-radius: 7px;
          border: 1px solid #CBD5E1;
          background: #F8FAFC;
          cursor: pointer;
          font-size: 0.76rem;
          font-weight: 800;
          color: #0F172A;
          white-space: nowrap;
        }

        /* 15. Settings view */
        .settings-editor-box {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 16px;
          border: 1px solid #E2E8F0;
          max-width: 700px;
          margin: 0 auto;
        }

        .settings-editor-box h3 {
          font-size: 1.05rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0 0 12px;
        }

        .settings-fields-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px 12px;
          margin: 0 0 14px;
        }

        .sfg-field.sfg-span-2 {
          grid-column: span 2;
        }

        @media (min-width: 640px) {
          .sfg-field.sfg-span-2 {
            grid-column: span 1;
          }
        }

        .sfg-field label {
          display: block;
          font-size: 0.74rem;
          font-weight: 700;
          color: #475569;
          margin-bottom: 4px;
        }

        .sfg-field input {
          width: 100%;
          box-sizing: border-box;
          padding: 9px 11px;
          border-radius: 10px;
          border: 1.5px solid #E2E8F0;
          font-size: 0.86rem;
          font-weight: 600;
          color: #0F172A;
          background: #F8FAFC;
        }

        .sfg-field input:focus {
          outline: none;
          border-color: #E8621A;
          background: #FFFFFF;
        }

        .btn-save-settings-action {
          width: 100%;
          background: #EA580C;
          color: white;
          border: none;
          padding: 12px;
          border-radius: 12px;
          font-size: 0.9rem;
          font-weight: 800;
          cursor: pointer;
        }

        /* ========================================================= */
        /* 📱 FIXED BOTTOM DOWNBAR NAVIGATION (Home, Order, Billing, Report, Menu) */
        /* ========================================================= */
        .admin-bottom-downbar {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: #FFFFFF;
          border-top: 1px solid #E2E8F0;
          display: flex;
          justify-content: space-around;
          align-items: center;
          padding: 8px 6px 10px;
          z-index: 2000;
          box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.05);
        }

        .abd-item {
          background: none;
          border: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 3px;
          color: #64748B;
          cursor: pointer;
          position: relative;
          padding: 4px 2px;
          flex: 1;
          min-width: 0;
          transition: all 0.2s;
        }

        .abd-item span {
          font-size: 0.68rem;
          font-weight: 700;
          white-space: nowrap;
          line-height: 1.1;
        }

        .abd-item.active {
          color: #EA580C;
        }

        .abd-counter-pill {
          position: absolute;
          top: 0;
          right: 20%;
          background: #EA580C;
          color: white;
          font-size: 0.65rem;
          font-weight: 900;
          padding: 2px 6px;
          border-radius: 50px;
          line-height: 1;
        }

        .abd-badge-dot {
          position: absolute;
          top: 4px;
          right: 32%;
          width: 8px;
          height: 8px;
          background: #EF4444;
          border-radius: 50%;
          border: 2px solid white;
        }

        .abd-badge-dot.warning {
          background: #F59E0B;
        }

        /* ========================================================= */
        /* 🧭 SLIDE-IN ERP MODULES SIDEBAR DRAWER (16 MODULES) */
        /* ========================================================= */
        .admin-sidebar-backdrop {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100%;
          background: rgba(15, 23, 42, 0.7);
          backdrop-filter: blur(5px);
          -webkit-backdrop-filter: blur(5px);
          z-index: 99999;
          display: flex;
          align-items: stretch;
        }

        .admin-sidebar-drawer {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: min(320px, 85%);
          height: 100%;
          background: #FFFFFF;
          display: flex;
          flex-direction: column;
          box-shadow: 15px 0 40px rgba(0, 0, 0, 0.25);
          z-index: 100000;
          overflow: hidden;
        }

        .asd-quick-shortcuts {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 6px;
          padding: 4px 14px 10px;
          border-bottom: 1px solid #F1F5F9;
          flex-shrink: 0;
        }

        .asd-qs-btn {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 10px;
          padding: 6px 4px;
          font-size: 0.7rem;
          font-weight: 700;
          color: #334155;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 3px;
          white-space: nowrap;
          cursor: pointer;
          transition: all 0.15s;
        }

        .asd-qs-btn:hover {
          background: #FFF7ED;
          border-color: #FDBA74;
          color: #EA580C;
        }

        .asd-qs-btn.salary {
          background: #ECFDF5;
          border-color: #A7F3D0;
          color: #059669;
        }

        .asd-qs-btn.salary:hover {
          background: #D1FAE5;
          border-color: #6EE7B7;
        }

        .asd-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 16px;
          border-bottom: 1px solid #F1F5F9;
          background: #FAFAFC;
        }

        .asd-brand-info {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .asd-logo-bubble {
          width: 36px;
          height: 36px;
          border-radius: 11px;
          background: linear-gradient(135deg, #EA580C, #C2410C);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 3px 10px rgba(234, 88, 12, 0.25);
          flex-shrink: 0;
        }

        .asd-title {
          font-size: 0.98rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0;
          line-height: 1.2;
        }

        .asd-subcount {
          font-size: 0.7rem;
          font-weight: 600;
          color: #64748B;
          display: block;
        }

        .asd-close-btn {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748B;
          cursor: pointer;
          transition: all 0.15s;
        }

        .asd-close-btn:hover {
          background: #FEE2E2;
          color: #EF4444;
          border-color: #FECACA;
        }

        .asd-search-box {
          margin: 10px 14px 8px;
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 11px;
          padding: 0 12px;
          height: 38px;
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .asd-search-box input {
          border: none;
          background: transparent;
          outline: none;
          width: 100%;
          font-size: 0.84rem;
          color: #0F172A;
        }

        .asd-clear-search {
          background: none;
          border: none;
          cursor: pointer;
          color: #94A3B8;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
        }

        .asd-modules-list {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          overscroll-behavior: contain;
          padding: 6px 12px;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .asd-module-group {
          display: flex;
          flex-direction: column;
        }

        .asd-module-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding: 7px 10px;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.15s;
          border: 1px solid transparent;
          user-select: none;
        }

        .asd-module-row:hover {
          background: #F8FAFC;
          border-color: #E2E8F0;
        }

        .asd-module-row.active {
          background: #FFF7ED;
          border-color: #FDBA74;
        }

        .asd-mr-left {
          display: flex;
          align-items: center;
          gap: 10px;
          flex: 1;
          min-width: 0;
        }

        .asd-module-text {
          flex: 1;
          min-width: 0;
          overflow: hidden;
        }

        .asd-module-icon-wrap {
          width: 32px;
          height: 32px;
          border-radius: 9px;
          background: #F1F5F9;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #475569;
          flex-shrink: 0;
          transition: all 0.15s;
        }

        .asd-module-row.active .asd-module-icon-wrap {
          background: #EA580C;
          color: #FFFFFF;
        }

        .asd-module-name {
          display: block;
          font-size: 0.85rem;
          font-weight: 700;
          color: #0F172A;
          line-height: 1.25;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .asd-module-row.active .asd-module-name {
          color: #C2410C;
        }

        .asd-module-subtext {
          display: block;
          font-size: 0.68rem;
          color: #94A3B8;
          margin-top: 1px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .asd-mr-right {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .asd-pill-badge {
          font-size: 0.65rem;
          font-weight: 800;
          padding: 2px 7px;
          border-radius: 50px;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .asd-pill-badge.primary {
          background: #FFF7ED;
          color: #EA580C;
        }

        .asd-pill-badge.warning {
          background: #FEF3C7;
          color: #B45309;
        }

        .asd-expand-toggle-btn {
          background: none;
          border: none;
          padding: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .asd-chevron {
          transition: transform 0.2s;
          color: #94A3B8;
        }

        .asd-chevron.rotated {
          transform: rotate(90deg);
          color: #EA580C;
        }

        .asd-subitems-tray {
          padding: 2px 0 6px 48px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          overflow: hidden;
        }

        .asd-subitem-link {
          background: none;
          border: none;
          text-align: left;
          padding: 6px 10px;
          font-size: 0.78rem;
          font-weight: 600;
          color: #64748B;
          cursor: pointer;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.15s;
        }

        .asd-subitem-link:hover {
          color: #EA580C;
          background: #FFF7ED;
        }

        .asd-sub-bullet {
          font-size: 0.7rem;
          color: #CBD5E1;
        }

        .asd-footer {
          border-top: 1px solid #F1F5F9;
          padding: 14px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #FAFAFC;
          flex-shrink: 0;
        }

        .asd-user-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          font-weight: 700;
          color: #10B981;
        }

        .asd-user-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #10B981;
          box-shadow: 0 0 8px rgba(16, 185, 129, 0.6);
        }

        .asd-footer-kitchen {
          background: #FFF7ED;
          color: #EA580C;
          border: 1px solid #FFEDD5;
          padding: 6px 10px;
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 800;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .asd-footer-logout {
          background: #FEE2E2;
          color: #DC2626;
          border: none;
          padding: 6px 14px;
          border-radius: 50px;
          font-size: 0.78rem;
          font-weight: 800;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: background 0.15s;
        }

        .asd-footer-logout:hover {
          background: #FECACA;
        }

        /* 14. Notifications & 16. Account Styles */
        .alerts-stream-container {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 8px;
        }

        .alert-empty-box {
          background: #FFFFFF;
          border: 1px dashed #CBD5E1;
          border-radius: 12px;
          padding: 20px;
          text-align: center;
          font-size: 0.82rem;
          font-weight: 600;
          color: #64748B;
        }

        .alert-card {
          background: #FFFFFF;
          border-radius: 12px;
          padding: 12px 14px;
          border: 1px solid #EEF2F6;
          display: flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
        }

        .alert-card.table-call {
          border-left: 4px solid #0284C7;
          background: #F0F9FF;
        }

        .alert-card.low-stock {
          border-left: 4px solid #DC2626;
          background: #FEF2F2;
        }

        .alert-card.new-order {
          border-left: 4px solid #EA580C;
          background: #FFF7ED;
        }

        .alert-card.billed-alert {
          border-left: 4px solid #16A34A;
          background: #F0FDF4;
        }

        .ac-icon {
          font-size: 1.3rem;
          flex-shrink: 0;
        }

        .ac-body {
          flex: 1;
          min-width: 0;
        }

        .ac-body h4 {
          font-size: 0.86rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0 0 2px;
        }

        .ac-body p {
          font-size: 0.76rem;
          color: #475569;
          margin: 0 0 2px;
          line-height: 1.3;
        }

        .ac-body small {
          font-size: 0.68rem;
          color: #94A3B8;
          font-weight: 600;
        }

        .ac-btn {
          padding: 7px 11px;
          border-radius: 9px;
          border: none;
          font-weight: 800;
          font-size: 0.74rem;
          cursor: pointer;
          white-space: nowrap;
          background: #0284C7;
          color: white;
          flex-shrink: 0;
          transition: opacity 0.15s;
        }

        .ac-btn.warning { background: #DC2626; }
        .ac-btn.primary { background: #EA580C; }
        .ac-btn.success { background: #16A34A; }
        .ac-btn:hover { opacity: 0.9; }

        .account-cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
          gap: 12px;
          margin-top: 4px;
        }

        .account-card {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 16px;
          border: 1px solid #EEF2F6;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
        }

        .acp-top {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px solid #F1F5F9;
        }

        .acp-avatar {
          font-size: 2.2rem;
          width: 52px;
          height: 52px;
          border-radius: 16px;
          background: #FFF7ED;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #FFEDD5;
          flex-shrink: 0;
        }

        .acp-top h4 {
          font-size: 1.05rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0 0 4px;
        }

        .acp-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .acp-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
          color: #64748B;
        }

        .acp-row strong {
          color: #0F172A;
          font-weight: 700;
        }

        /* ========================================================= */
        /* ✏️ EDIT MENU PRICES VIEW */
        /* ========================================================= */
        .edit-price-view {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .ep-top-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          padding: 2px 2px 0;
        }

        .ep-title-group {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ep-top-row h2 {
          font-size: 1.15rem;
          font-weight: 800;
          margin: 0;
          color: #0F172A;
        }

        .ep-count-pill {
          font-size: 0.72rem;
          font-weight: 700;
          color: #64748B;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          padding: 2px 8px;
          border-radius: 50px;
        }

        .ep-save-all-btn {
          background: #16A34A;
          color: #FFFFFF;
          border: none;
          padding: 7px 14px;
          border-radius: 50px;
          font-size: 0.78rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          cursor: pointer;
          box-shadow: 0 3px 10px rgba(22, 163, 74, 0.25);
        }

        .ep-saved-toast {
          background: #DCFCE7;
          border: 1px solid #86EFAC;
          color: #166534;
          padding: 10px 14px;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .ep-controls-bar {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 8px;
        }

        .ep-search-box {
          flex: 1;
          min-width: 0;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 12px;
          padding: 0 12px;
          height: 40px;
          display: flex;
          align-items: center;
          gap: 8px;
          color: #64748B;
        }

        .ep-search-box input {
          border: none;
          outline: none;
          background: transparent;
          width: 100%;
          min-width: 0;
          font-size: 0.84rem;
          font-weight: 500;
          color: #0F172A;
        }

        .ep-clear-btn {
          background: #F1F5F9;
          border: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #64748B;
          flex-shrink: 0;
        }

        .ep-cat-select {
          height: 40px;
          max-width: 155px;
          padding: 0 10px;
          border-radius: 12px;
          border: 1px solid #E2E8F0;
          background: #FFFFFF;
          color: #334155;
          font-family: inherit;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
          outline: none;
          flex-shrink: 0;
        }

        .ep-cat-select.active {
          border-color: #EA580C;
          background: #FFF7ED;
          color: #EA580C;
        }

        .ep-items-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
          gap: 8px;
        }

        .ep-item-card {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 14px;
          padding: 10px 12px;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          box-shadow: 0 1px 4px rgba(15, 23, 42, 0.02);
          transition: border-color 0.15s, background 0.15s;
        }

        .ep-item-card.dirty {
          border-color: #FDBA74;
          background: #FFFBF5;
        }

        .ep-item-card.saved {
          border-color: #86EFAC;
          background: #F0FDF4;
        }

        .ep-item-left {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          flex: 1;
        }

        .ep-veg-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .ep-veg-dot.veg {
          background: #16A34A;
        }

        .ep-veg-dot.non-veg {
          background: #DC2626;
        }

        .ep-item-text {
          min-width: 0;
          flex: 1;
        }

        .ep-item-name {
          font-size: 0.9rem;
          font-weight: 700;
          color: #0F172A;
          margin: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .ep-item-sub {
          display: block;
          font-size: 0.7rem;
          color: #64748B;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .ep-price-editor-controls {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .ep-input-wrap {
          width: 82px;
          display: flex;
          align-items: center;
          background: #F8FAFC;
          border: 1.5px solid #CBD5E1;
          border-radius: 10px;
          padding: 0 8px;
          height: 36px;
        }

        .ep-input-wrap:focus-within {
          border-color: #EA580C;
          background: #FFFFFF;
          box-shadow: 0 0 0 2px rgba(234, 88, 12, 0.12);
        }

        .ep-rupee-symbol {
          font-weight: 700;
          color: #64748B;
          margin-right: 3px;
          font-size: 0.82rem;
        }

        .ep-price-input {
          border: none;
          outline: none;
          width: 100%;
          min-width: 0;
          font-size: 0.9rem;
          font-weight: 700;
          color: #0F172A;
          background: transparent;
          font-variant-numeric: tabular-nums;
        }

        .ep-save-btn {
          height: 36px;
          min-width: 56px;
          padding: 0 12px;
          border-radius: 10px;
          border: none;
          background: #F1F5F9;
          color: #94A3B8;
          font-weight: 700;
          font-size: 0.78rem;
          cursor: not-allowed;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.15s;
        }

        .ep-save-btn.active {
          background: #EA580C;
          color: #FFFFFF;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(234, 88, 12, 0.25);
        }

        .ep-save-btn.done {
          background: #16A34A;
          color: #FFFFFF;
          cursor: default;
        }

        /* Desktop Sidebar & Top Nav Hidden on Mobile/Tablet */
        .admin-desktop-sidebar,
        .atb-desktop-nav {
          display: none;
        }

        /* ========================================================= */
        /* 💻 DESKTOP & TABLET ("SYSTEM") LAYOUT — MOBILE UNTOUCHED */
        /* ========================================================= */
        @media (min-width: 768px) {
          .admin-console-layout {
            padding-bottom: 108px;
          }
          .admin-bottom-downbar {
            max-width: 580px;
            margin: 0 auto 14px;
            border-radius: 18px;
            border: 1px solid #E2E8F0;
            padding: 8px 16px 10px;
            box-shadow: 0 10px 30px rgba(15, 23, 42, 0.1);
          }
          .recent-orders-stream,
          .bill-cards-list,
          .salary-cards-list,
          .alerts-stream-container {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
            gap: 12px;
          }
          .pay-method-cards-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 12px;
          }
          .ep-items-grid {
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 12px;
          }
          .settings-editor-box {
            max-width: 860px;
            padding: 22px 24px;
          }
        }

        @media (min-width: 1024px) {
          .atb-sidebar-toggle-btn,
          .admin-sidebar-backdrop,
          .admin-bottom-downbar {
            display: none !important;
          }
          .admin-console-layout {
            padding-bottom: 32px;
          }
          .atb-desktop-nav {
            display: flex;
            align-items: center;
            gap: 6px;
            background: #F8FAFC;
            border: 1px solid #E2E8F0;
            padding: 4px;
            border-radius: 12px;
            flex-shrink: 0;
          }
          .atb-dnav-btn {
            border: none;
            background: transparent;
            color: #475569;
            font-size: 0.8rem;
            font-weight: 700;
            padding: 7px 12px;
            border-radius: 9px;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            cursor: pointer;
            white-space: nowrap;
            transition: all 0.15s;
          }
          .atb-dnav-btn:hover {
            color: #0F172A;
            background: rgba(255, 255, 255, 0.7);
          }
          .atb-dnav-btn.active {
            background: #FFFFFF;
            color: #EA580C;
            box-shadow: 0 2px 6px rgba(15, 23, 42, 0.06);
          }
          .atb-dnav-pill {
            background: #EA580C;
            color: #FFFFFF;
            font-size: 0.68rem;
            font-weight: 800;
            padding: 1px 6px;
            border-radius: 999px;
          }
          .admin-body-shell {
            display: flex;
            align-items: flex-start;
            width: 100%;
            max-width: 1680px;
            margin: 0 auto;
          }
          .admin-desktop-sidebar {
            display: flex;
            flex-direction: column;
            width: 268px;
            flex-shrink: 0;
            position: sticky;
            top: 63px;
            height: calc(100vh - 63px);
            background: #FFFFFF;
            border-right: 1px solid #E2E8F0;
            overflow: hidden;
          }
          .admin-desktop-sidebar .asd-close-btn {
            display: none;
          }
          .admin-main-viewport {
            flex: 1;
            min-width: 0;
            max-width: none;
            padding: 22px 28px 40px;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminConsole;

