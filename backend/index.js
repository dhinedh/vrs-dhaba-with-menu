require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dns = require('dns');

const app = express();
const allowedFrontend = process.env.FRONTEND_URL;
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || origin.startsWith('http://localhost:') || origin.startsWith('http://127.0.0.1:') || origin === allowedFrontend) {
      return callback(null, true);
    }
    return callback(null, true);
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());

// MongoDB Connection (cached for serverless + local Express)
mongoose.set('bufferCommands', false);
let cachedConn = null;
let lastDbAttemptFailedAt = 0;
let lastDbError = null;

async function ensureDbConnected() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (!process.env.MONGODB_URI) {
    lastDbError = 'MONGODB_URI is not set';
    return null;
  }
  if (Date.now() - lastDbAttemptFailedAt < 2000 && cachedConn === null) {
    return null;
  }
  if (!cachedConn) {
    cachedConn = mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000
    }).catch(async err => {
      // On local Windows setups whose router DNS refuses UDP SRV queries, fall back to public DNS and retry once
      if (!process.env.VERCEL && err && typeof err.message === 'string' && err.message.includes('querySrv')) {
        try {
          dns.setServers(['8.8.8.8', '1.1.1.1']);
          return await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000, connectTimeoutMS: 10000 });
        } catch (retryErr) {
          throw retryErr;
        }
      }
      throw err;
    }).then(conn => {
      lastDbError = null;
      console.log("Connected to MongoDB Atlas");
      return conn;
    }).catch(err => {
      cachedConn = null;
      lastDbAttemptFailedAt = Date.now();
      lastDbError = err.message;
      console.error("MongoDB Connection Error:", err.message);
      return null;
    });
  }
  await cachedConn;
  return mongoose.connection;
}

app.get('/', async (req, res) => {
  await ensureDbConnected();
  res.json({
    ok: true,
    service: 'ABC Restaurant Backend API',
    dbConnected: mongoose.connection.readyState === 1
  });
});

app.get('/api/health', async (req, res) => {
  await ensureDbConnected();
  res.json({
    ok: true,
    service: 'ABC Restaurant Backend API',
    dbConnected: mongoose.connection.readyState === 1,
    ...(mongoose.connection.readyState !== 1 && lastDbError ? { dbError: lastDbError } : {})
  });
});

app.use('/api', async (req, res, next) => {
  await ensureDbConnected();
  if (req.path !== '/health' && mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      error: 'Database unavailable — ensure MongoDB Atlas Network Access allows 0.0.0.0/0',
      dbConnected: false
    });
  }
  next();
});

// --- SCHEMAS & MODELS ---
const menuSchema = new mongoose.Schema({
  no: String,
  code: String,
  name: String,
  name_en: String,
  name_ta: String,
  price: Number,
  category: String,
  category_id: Number,
  veg: { type: Boolean, default: true },
  available: { type: Boolean, default: true },
  is_special: { type: Boolean, default: false }
});

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mobile: { type: String, required: true, unique: true },
  email: String,
  birthday: String,
  anniversary: String,
  notes: String,
  firstVisit: { type: Date, default: Date.now },
  lastVisit: { type: Date, default: Date.now },
  totalVisits: { type: Number, default: 1 },
  totalSpend: { type: Number, default: 0 },
  tags: [String]
});

const offerSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  title: String,
  discountType: { type: String, enum: ['flat', 'percentage', 'happy_hours', 'first_order', 'combo', 'festival'], default: 'flat' },
  discountValue: Number,
  minBillAmount: { type: Number, default: 0 },
  validUntil: String,
  isActive: { type: Boolean, default: true },
  notes: String
});

const expenseSchema = new mongoose.Schema({
  category: { type: String, required: true }, // 'Vegetables', 'Meat', 'Gas', 'Rent', 'Salary', 'Others'
  amount: { type: Number, required: true },
  notes: String,
  date: { type: Date, default: Date.now }
});

const orderSchema = new mongoose.Schema({
  id: String, // Custom ID like ORD-123
  tableNumber: String,
  tokenNumber: String, // e.g. TK-01
  items: Array,
  total: Number,
  subtotal: Number,
  packagingCharge: { type: Number, default: 0 },
  deliveryFee: { type: Number, default: 0 },
  discountAmount: { type: Number, default: 0 },
  discountCode: String,
  netTotal: Number,
  customerMobile: String,
  customerName: String,
  orderType: { type: String, default: 'Dine-in' }, // Dine-in vs Takeaway vs Delivery
  deliveryAddress: Object,
  deliveryPartner: Object,
  deliveryStatus: { type: String, default: 'Confirmed' },
  deliveryInstructions: String,
  estimatedPickupTime: String, // e.g. 15 mins
  estimatedDeliveryTime: String, // e.g. 30-35 mins
  takeawayStatus: { type: String, default: 'Order' }, // Order, Kitchen, Ready, Packing, Billing, Payment, Completed
  waiterName: { type: String, default: 'Staff' },
  paymentMethod: { type: String, default: 'Cash' }, // Cash, UPI, Card
  paymentStatus: String,
  isBilled: { type: Boolean, default: false },
  isClosed: { type: Boolean, default: false },
  billedAt: Date,
  notes: String,
  status: { type: String, default: 'Pending' },
  created_at: { type: Date, default: Date.now }
});

const settingsSchema = new mongoose.Schema({
  name: { type: String, default: "ABC Restaurant" },
  tagline: { type: String, default: "Fresh & Tasty" },
  phone: { type: String, default: "9000000000" },
  address: { type: String, default: "123 Demo Street, Demo City" },
  gst: { type: Number, default: 5 },
  packagingCharge: { type: Number, default: 15 },
  deliveryFee: { type: Number, default: 30 },
  freeDeliveryAbove: { type: Number, default: 299 },
  deliveryEnabled: { type: Boolean, default: true },
  orderingMode: { type: String, default: 'SELF_ORDER' }
});

const Menu = mongoose.model('Menu', menuSchema);
const Order = mongoose.model('Order', orderSchema);
const Settings = mongoose.model('Settings', settingsSchema);
const Customer = mongoose.model('Customer', customerSchema);
const Offer = mongoose.model('Offer', offerSchema);
const Expense = mongoose.model('Expense', expenseSchema);

// Helper to format Mongo docs for frontend
const format = (doc) => {
  if (!doc) return null;
  const obj = doc.toObject();
  obj.id = obj._id.toString();
  return obj;
};

// --- MENU ROUTES ---
app.get('/api/menu', async (req, res) => {
  try {
    const items = await Menu.find();
    res.json(items.map(i => ({
      ...i.toObject(),
      id: i._id.toString(),
      name: i.name_en || i.name,
      no: i.code || i.no
    })));
  } catch (err) { res.status(500).json(err); }
});

app.post('/api/menu', async (req, res) => {
  try {
    const newItem = new Menu(req.body);
    await newItem.save();
    res.json(format(newItem));
  } catch (err) { res.status(500).json(err); }
});

app.put('/api/menu/:id', async (req, res) => {
  try {
    await Menu.findByIdAndUpdate(req.params.id, req.body);
    res.json({ success: true });
  } catch (err) { res.status(500).json(err); }
});

app.delete('/api/menu/:id', async (req, res) => {
  try {
    await Menu.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) { res.status(500).json(err); }
});

// --- ORDER ROUTES ---
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await Order.find().sort({ created_at: -1 });
    res.json(orders.map(o => ({ ...o.toObject(), id: o._id.toString() })));
  } catch (err) { res.status(500).json(err); }
});

app.post('/api/orders', async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();

    // Auto update or create Customer record if customerMobile provided
    if (newOrder.customerMobile && newOrder.customerMobile.trim().length >= 10) {
      const mob = newOrder.customerMobile.trim();
      let customer = await Customer.findOne({ mobile: mob });
      const orderSpend = newOrder.netTotal || newOrder.total || 0;
      if (customer) {
        customer.totalVisits += 1;
        customer.totalSpend += orderSpend;
        customer.lastVisit = new Date();
        if (newOrder.customerName && (!customer.name || customer.name === "Guest")) {
          customer.name = newOrder.customerName;
        }
        await customer.save();
      } else {
        customer = new Customer({
          name: newOrder.customerName || "Customer",
          mobile: mob,
          totalVisits: 1,
          totalSpend: orderSpend,
          firstVisit: new Date(),
          lastVisit: new Date(),
          tags: ["New Customer"]
        });
        await customer.save();
      }
    }

    res.json({ ...newOrder.toObject(), id: newOrder._id.toString() });
  } catch (err) { res.status(500).json(err); }
});

app.patch('/api/orders/:id/status', async (req, res) => {
  try {
    const update = { status: req.body.status };
    if (req.body.paymentStatus) update.paymentStatus = req.body.paymentStatus;
    if (req.body.takeawayStatus) update.takeawayStatus = req.body.takeawayStatus;
    if (req.body.deliveryStatus) update.deliveryStatus = req.body.deliveryStatus;
    if (req.body.isBilled !== undefined) update.isBilled = req.body.isBilled;
    if (req.body.isClosed !== undefined) update.isClosed = req.body.isClosed;
    if (req.body.billedAt) update.billedAt = req.body.billedAt;

    let order = null;
    if (mongoose.Types.ObjectId.isValid(req.params.id)) {
      order = await Order.findByIdAndUpdate(req.params.id, update, { new: true });
    }
    if (!order) {
      order = await Order.findOneAndUpdate({ id: req.params.id }, update, { new: true });
    }
    res.json({ success: true, order });
  } catch (err) { res.status(500).json(err); }
});

app.patch('/api/orders/:id/delivery-status', async (req, res) => {
  try {
    const update = {
      deliveryStatus: req.body.deliveryStatus,
      status: req.body.deliveryStatus === 'Delivered' ? 'Ready' : 'Confirmed'
    };
    let order = null;
    if (mongoose.Types.ObjectId.isValid(req.params.id)) {
      order = await Order.findByIdAndUpdate(req.params.id, update, { new: true });
    }
    if (!order) {
      order = await Order.findOneAndUpdate({ id: req.params.id }, update, { new: true });
    }
    res.json({ success: true, order });
  } catch (err) { res.status(500).json(err); }
});

app.patch('/api/orders/:id/assign-rider', async (req, res) => {
  try {
    await Order.findByIdAndUpdate(req.params.id, { 
      deliveryPartner: req.body.deliveryPartner,
      deliveryStatus: 'Dispatched'
    });
    res.json({ success: true });
  } catch (err) { res.status(500).json(err); }
});

app.put('/api/orders/:id', async (req, res) => {
  try {
    await Order.findByIdAndUpdate(req.params.id, req.body);
    res.json({ success: true });
  } catch (err) { res.status(500).json(err); }
});

// --- CUSTOMER ROUTES ---
app.get('/api/customers', async (req, res) => {
  try {
    const customers = await Customer.find().sort({ lastVisit: -1 });
    res.json(customers.map(format));
  } catch (err) { res.status(500).json(err); }
});

app.post('/api/customers', async (req, res) => {
  try {
    const newCustomer = new Customer(req.body);
    await newCustomer.save();
    res.json(format(newCustomer));
  } catch (err) { res.status(500).json(err); }
});

app.put('/api/customers/:id', async (req, res) => {
  try {
    await Customer.findByIdAndUpdate(req.params.id, req.body);
    res.json({ success: true });
  } catch (err) { res.status(500).json(err); }
});

app.delete('/api/customers/:id', async (req, res) => {
  try {
    await Customer.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) { res.status(500).json(err); }
});

// --- OFFERS ROUTES ---
app.get('/api/offers', async (req, res) => {
  try {
    const offers = await Offer.find();
    res.json(offers.map(format));
  } catch (err) { res.status(500).json(err); }
});

app.post('/api/offers', async (req, res) => {
  try {
    const newOffer = new Offer(req.body);
    await newOffer.save();
    res.json(format(newOffer));
  } catch (err) { res.status(500).json(err); }
});

app.put('/api/offers/:id', async (req, res) => {
  try {
    await Offer.findByIdAndUpdate(req.params.id, req.body);
    res.json({ success: true });
  } catch (err) { res.status(500).json(err); }
});

app.delete('/api/offers/:id', async (req, res) => {
  try {
    await Offer.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) { res.status(500).json(err); }
});

// --- EXPENSES ROUTES ---
app.get('/api/expenses', async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json(expenses.map(format));
  } catch (err) { res.status(500).json(err); }
});

app.post('/api/expenses', async (req, res) => {
  try {
    const newExp = new Expense(req.body);
    await newExp.save();
    res.json(format(newExp));
  } catch (err) { res.status(500).json(err); }
});

app.delete('/api/expenses/:id', async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) { res.status(500).json(err); }
});

// --- SETTINGS ---
app.get('/api/settings', async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings();
      await settings.save();
    }
    res.json(settings);
  } catch (err) { 
    res.json({ name: "ABC Restaurant", tagline: "Fresh & Tasty", phone: "9000000000", address: "123 Demo Street, Demo City", gst: 5 });
  }
});

app.post('/api/settings', async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (settings) {
      Object.assign(settings, req.body);
      await settings.save();
    } else {
      settings = new Settings(req.body);
      await settings.save();
    }
    res.json({ success: true });
  } catch (err) { res.status(500).json(err); }
});

// --- STATS & REPORTS ---
app.get('/api/stats', async (req, res) => {
  try {
    const orders = await Order.find();
    const totalRevenue = orders.reduce((acc, o) => acc + (o.netTotal || o.total || 0), 0);
    const dineInRevenue = orders.filter(o => o.orderType === 'Dine-in' || (!o.orderType && o.tableNumber !== 'Takeaway' && o.tableNumber !== 'Delivery')).reduce((acc, o) => acc + (o.netTotal || o.total || 0), 0);
    const takeawayRevenue = orders.filter(o => o.orderType === 'Takeaway').reduce((acc, o) => acc + (o.netTotal || o.total || 0), 0);
    const deliveryRevenue = orders.filter(o => o.orderType === 'Delivery').reduce((acc, o) => acc + (o.netTotal || o.total || 0), 0);
    
    res.json({
      totalRevenue,
      dineInRevenue,
      takeawayRevenue,
      deliveryRevenue,
      totalOrders: orders.length,
      deliveryOrdersCount: orders.filter(o => o.orderType === 'Delivery').length,
      pendingCount: orders.filter(o => o.status === 'Pending' || o.deliveryStatus === 'Confirmed').length,
      completedCount: orders.filter(o => o.status === 'Ready' || o.status === 'Billed' || o.deliveryStatus === 'Delivered').length
    });
  } catch (err) { res.status(500).json(err); }
});

if (!process.env.VERCEL && require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`MongoDB Backend running on http://localhost:${PORT}`);
  });
}

module.exports = app;
