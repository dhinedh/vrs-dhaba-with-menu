import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  Calendar, 
  ShoppingBag, 
  PieChart, 
  CreditCard, 
  Users, 
  Download, 
  Printer, 
  DollarSign, 
  UserCheck, 
  Layers, 
  ChevronRight, 
  ArrowUpRight, 
  Percent 
} from 'lucide-react';
import { motion } from 'framer-motion';

export const ReportsAnalytics = ({ orders = [], expenses = [], customers = [] }) => {
  const [activeReportTab, setActiveReportTab] = useState('DAILY'); // DAILY, MONTHLY, ITEM, CATEGORY, WAITER, PAYMENT, CUSTOMER, PROFIT
  const [dateFilter, setDateFilter] = useState('ALL'); // ALL, TODAY, YESTERDAY, THIS_MONTH

  // Date range filtering helper
  const filteredOrders = useMemo(() => {
    const now = new Date();
    const todayStr = now.toISOString().slice(0, 10);

    return orders.filter(o => {
      if (dateFilter === 'ALL') return true;

      const oDate = new Date(o.timestamp || o.created_at || Date.now());
      const oDateStr = oDate.toISOString().slice(0, 10);

      if (dateFilter === 'TODAY') return oDateStr === todayStr;
      if (dateFilter === 'YESTERDAY') {
        const yest = new Date(now);
        yest.setDate(now.getDate() - 1);
        return oDateStr === yest.toISOString().slice(0, 10);
      }
      if (dateFilter === 'THIS_MONTH') {
        return oDate.getMonth() === now.getMonth() && oDate.getFullYear() === now.getFullYear();
      }
      return true;
    });
  }, [orders, dateFilter]);

  // Overall KPI metrics
  const totalRevenue = filteredOrders.reduce((sum, o) => sum + (o.netTotal || o.total || 0), 0);
  const totalOrdersCount = filteredOrders.length;
  const dineInOrders = filteredOrders.filter(o => o.orderType !== 'Takeaway');
  const takeawayOrders = filteredOrders.filter(o => o.orderType === 'Takeaway');
  const totalDiscounts = filteredOrders.reduce((sum, o) => sum + (o.discountAmount || 0), 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);
  const netProfit = totalRevenue - totalExpenses;

  // 1. Daily Sales Report
  const dailySalesData = useMemo(() => {
    const dayMap = {};
    filteredOrders.forEach(o => {
      const d = new Date(o.timestamp || o.created_at || Date.now()).toLocaleDateString();
      if (!dayMap[d]) dayMap[d] = { date: d, revenue: 0, count: 0, discounts: 0 };
      dayMap[d].revenue += (o.netTotal || o.total || 0);
      dayMap[d].count += 1;
      dayMap[d].discounts += (o.discountAmount || 0);
    });
    return Object.values(dayMap).sort((a,b) => new Date(b.date) - new Date(a.date));
  }, [filteredOrders]);

  // 2. Monthly Sales Report
  const monthlySalesData = useMemo(() => {
    const monthMap = {};
    filteredOrders.forEach(o => {
      const d = new Date(o.timestamp || o.created_at || Date.now());
      const key = `${d.toLocaleString('default', { month: 'long' })} ${d.getFullYear()}`;
      if (!monthMap[key]) monthMap[key] = { month: key, revenue: 0, count: 0 };
      monthMap[key].revenue += (o.netTotal || o.total || 0);
      monthMap[key].count += 1;
    });
    return Object.values(monthMap);
  }, [filteredOrders]);

  // 3. Item-wise Sales Report
  const itemWiseData = useMemo(() => {
    const itemMap = {};
    filteredOrders.forEach(o => {
      if (o.items && Array.isArray(o.items)) {
        o.items.forEach(item => {
          const key = item.name;
          if (!itemMap[key]) itemMap[key] = { name: key, category: item.category || 'General', qty: 0, revenue: 0 };
          itemMap[key].qty += (item.quantity || 1);
          itemMap[key].revenue += (item.price * (item.quantity || 1));
        });
      }
    });
    return Object.values(itemMap).sort((a,b) => b.qty - a.qty);
  }, [filteredOrders]);

  // 4. Category-wise Sales Report
  const categoryWiseData = useMemo(() => {
    const catMap = {};
    itemWiseData.forEach(item => {
      const cat = item.category;
      if (!catMap[cat]) catMap[cat] = { category: cat, qty: 0, revenue: 0 };
      catMap[cat].qty += item.qty;
      catMap[cat].revenue += item.revenue;
    });
    return Object.values(catMap).sort((a,b) => b.revenue - a.revenue);
  }, [itemWiseData]);

  // 5. Waiter-wise Sales Report
  const waiterWiseData = useMemo(() => {
    const wMap = {};
    filteredOrders.forEach(o => {
      const w = o.waiterName || 'Staff';
      if (!wMap[w]) wMap[w] = { name: w, count: 0, revenue: 0 };
      wMap[w].count += 1;
      wMap[w].revenue += (o.netTotal || o.total || 0);
    });
    return Object.values(wMap).sort((a,b) => b.revenue - a.revenue);
  }, [filteredOrders]);

  // 6. Payment-wise Sales Report
  const paymentWiseData = useMemo(() => {
    const pMap = { Cash: 0, UPI: 0, Card: 0 };
    filteredOrders.forEach(o => {
      const pm = o.paymentMethod || 'Cash';
      if (!pMap[pm]) pMap[pm] = 0;
      pMap[pm] += (o.netTotal || o.total || 0);
    });
    return Object.entries(pMap).map(([method, amount]) => ({ method, amount }));
  }, [filteredOrders]);

  // 7. Customer-wise Sales Report
  const customerWiseData = useMemo(() => {
    const cMap = {};
    filteredOrders.forEach(o => {
      const mob = o.customerMobile || 'Walk-in';
      const name = o.customerName || 'Customer';
      if (!cMap[mob]) cMap[mob] = { mobile: mob, name, visits: 0, totalSpend: 0 };
      cMap[mob].visits += 1;
      cMap[mob].totalSpend += (o.netTotal || o.total || 0);
    });
    return Object.values(cMap).sort((a,b) => b.totalSpend - a.totalSpend);
  }, [filteredOrders]);

  // Export to CSV helper
  const exportCurrentReportCSV = () => {
    let headers = [];
    let rows = [];

    if (activeReportTab === 'DAILY') {
      headers = ['Date', 'Total Orders', 'Discounts (₹)', 'Net Sales Revenue (₹)'];
      rows = dailySalesData.map(d => [d.date, d.count, d.discounts, d.revenue]);
    } else if (activeReportTab === 'MONTHLY') {
      headers = ['Month', 'Orders Count', 'Net Sales Revenue (₹)'];
      rows = monthlySalesData.map(m => [m.month, m.count, m.revenue]);
    } else if (activeReportTab === 'ITEM') {
      headers = ['Item Name', 'Category', 'Quantity Sold', 'Total Revenue (₹)'];
      rows = itemWiseData.map(i => [i.name, i.category, i.qty, i.revenue]);
    } else if (activeReportTab === 'CATEGORY') {
      headers = ['Category', 'Total Items Sold', 'Total Revenue (₹)'];
      rows = categoryWiseData.map(c => [c.category, c.qty, c.revenue]);
    } else if (activeReportTab === 'WAITER') {
      headers = ['Waiter Name', 'Orders Processed', 'Total Sales Handled (₹)'];
      rows = waiterWiseData.map(w => [w.name, w.count, w.revenue]);
    } else if (activeReportTab === 'PAYMENT') {
      headers = ['Payment Method', 'Total Sales Amount (₹)'];
      rows = paymentWiseData.map(p => [p.method, p.amount]);
    } else if (activeReportTab === 'CUSTOMER') {
      headers = ['Mobile / Customer', 'Name', 'Total Orders', 'Total Spending (₹)'];
      rows = customerWiseData.map(c => [c.mobile, c.name, c.visits, c.totalSpend]);
    } else if (activeReportTab === 'PROFIT') {
      headers = ['Metric', 'Amount (₹)'];
      rows = [
        ['Total Sales Revenue', totalRevenue],
        ['Total Recorded Expenses', totalExpenses],
        ['Net Operating Profit', netProfit]
      ];
    }

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ABC_Restaurant_${activeReportTab}_Report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatRupee = (n) => (n < 0 ? `-₹${Math.abs(n).toLocaleString('en-IN')}` : `₹${Number(n || 0).toLocaleString('en-IN')}`);

  return (
    <div className="reports-suite-container">
      {/* Compact Header & Controls */}
      <div className="reports-header-card">
        <div className="r-header-title">
          <h2>Sales Report</h2>
          <button type="button" className="btn-export-csv" onClick={exportCurrentReportCSV}>
            <Download size={14} /> Export CSV
          </button>
        </div>

        <div className="date-filter-group">
          <button type="button" className={dateFilter === 'ALL' ? 'active' : ''} onClick={() => setDateFilter('ALL')}>All Time</button>
          <button type="button" className={dateFilter === 'TODAY' ? 'active' : ''} onClick={() => setDateFilter('TODAY')}>Today</button>
          <button type="button" className={dateFilter === 'YESTERDAY' ? 'active' : ''} onClick={() => setDateFilter('YESTERDAY')}>Yesterday</button>
          <button type="button" className={dateFilter === 'THIS_MONTH' ? 'active' : ''} onClick={() => setDateFilter('THIS_MONTH')}>Month</button>
        </div>

        {/* Overview KPI Cards (2x2 on mobile) */}
        <div className="kpi-grid">
          <div className="kpi-card green">
            <div className="kpi-top-line">
              <span>Revenue</span>
              <span className="kpi-icon"><TrendingUp size={15} /></span>
            </div>
            <h3>{formatRupee(totalRevenue)}</h3>
            <small>{totalOrdersCount} {totalOrdersCount === 1 ? 'order' : 'orders'}</small>
          </div>

          <div className="kpi-card blue">
            <div className="kpi-top-line">
              <span>Dine-in</span>
              <span className="kpi-icon"><ShoppingBag size={15} /></span>
            </div>
            <h3>{formatRupee(dineInOrders.reduce((a,b)=>a+(b.netTotal||b.total||0),0))}</h3>
            <small>Takeaway {formatRupee(takeawayOrders.reduce((a,b)=>a+(b.netTotal||b.total||0),0))}</small>
          </div>

          <div className="kpi-card orange">
            <div className="kpi-top-line">
              <span>Discounts</span>
              <span className="kpi-icon"><Percent size={15} /></span>
            </div>
            <h3>{formatRupee(totalDiscounts)}</h3>
            <small>Offers & coupons</small>
          </div>

          <div className="kpi-card purple">
            <div className="kpi-top-line">
              <span>Net Profit</span>
              <span className="kpi-icon"><DollarSign size={15} /></span>
            </div>
            <h3>{formatRupee(netProfit)}</h3>
            <small>Exp: {formatRupee(totalExpenses)}</small>
          </div>
        </div>
      </div>

      {/* Main Report View Content */}
      <div className="report-content-card">
        <div className="report-card-topbar">
          <h3>
            {activeReportTab === 'DAILY' && 'Daily Sales'}
            {activeReportTab === 'MONTHLY' && 'Monthly Sales'}
            {activeReportTab === 'ITEM' && 'Item Ranking'}
            {activeReportTab === 'CATEGORY' && 'Categories'}
            {activeReportTab === 'WAITER' && 'Waiter Sales'}
            {activeReportTab === 'PAYMENT' && 'Payment Split'}
            {activeReportTab === 'CUSTOMER' && 'Customers'}
            {activeReportTab === 'PROFIT' && 'Profit & Loss'}
          </h3>
          <select
            className="report-type-select"
            value={activeReportTab}
            onChange={e => setActiveReportTab(e.target.value)}
            aria-label="Select report view"
          >
            <option value="DAILY">Daily Sales</option>
            <option value="MONTHLY">Monthly Sales</option>
            <option value="ITEM">Items</option>
            <option value="CATEGORY">Categories</option>
            <option value="WAITER">Waiters</option>
            <option value="PAYMENT">Payments</option>
            <option value="CUSTOMER">Customers</option>
            <option value="PROFIT">Profit & Loss</option>
          </select>
        </div>

        {/* 1. Daily Sales */}
        {activeReportTab === 'DAILY' && (
          <div className="report-table-view">
            <table className="rpt-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Orders</th>
                  <th>Disc.</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {dailySalesData.map((d, i) => (
                  <tr key={i}>
                    <td><strong>{d.date}</strong></td>
                    <td>{d.count}</td>
                    <td className="orange-txt">₹{d.discounts}</td>
                    <td className="green-txt"><strong>₹{d.revenue}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 2. Monthly Sales */}
        {activeReportTab === 'MONTHLY' && (
          <div className="report-table-view">
            <table className="rpt-table">
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Orders</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {monthlySalesData.map((m, i) => (
                  <tr key={i}>
                    <td><strong>{m.month}</strong></td>
                    <td>{m.count}</td>
                    <td className="green-txt"><strong>₹{m.revenue}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 3. Item-wise Sales */}
        {activeReportTab === 'ITEM' && (
          <div className="report-table-view">
            <table className="rpt-table">
              <thead>
                <tr>
                  <th>Dish</th>
                  <th>Qty</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {itemWiseData.map((item, i) => (
                  <tr key={i}>
                    <td>
                      <strong>#{i+1} {item.name}</strong>
                      <div className="rpt-sub-cat">{item.category}</div>
                    </td>
                    <td><strong>{item.qty}</strong></td>
                    <td className="green-txt"><strong>₹{item.revenue}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 4. Category-wise Sales */}
        {activeReportTab === 'CATEGORY' && (
          <div className="report-table-view">
            <div className="cat-progress-list">
              {categoryWiseData.map((c, i) => {
                const percent = totalRevenue ? Math.round((c.revenue / totalRevenue) * 100) : 0;
                return (
                  <div key={i} className="cat-bar-item">
                    <div className="cat-bar-header">
                      <strong>{c.category} ({c.qty})</strong>
                      <span>₹{c.revenue} ({percent}%)</span>
                    </div>
                    <div className="progress-bg">
                      <div className="progress-fill" style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 5. Waiter-wise Sales */}
        {activeReportTab === 'WAITER' && (
          <div className="report-table-view">
            <table className="rpt-table">
              <thead>
                <tr>
                  <th>Waiter</th>
                  <th>Orders</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {waiterWiseData.map((w, i) => (
                  <tr key={i}>
                    <td><strong>{w.name}</strong></td>
                    <td>{w.count}</td>
                    <td className="green-txt"><strong>₹{w.revenue}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 6. Payment-wise Sales */}
        {activeReportTab === 'PAYMENT' && (
          <div className="report-table-view">
            <div className="payment-cards-grid">
              {paymentWiseData.map(p => (
                <div key={p.method} className="payment-kpi-card">
                  <span className="p-method">{p.method}</span>
                  <h3 className="p-amount">₹{p.amount}</h3>
                  <small>{totalRevenue ? Math.round((p.amount / totalRevenue) * 100) : 0}% of sales</small>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. Customer-wise Sales */}
        {activeReportTab === 'CUSTOMER' && (
          <div className="report-table-view">
            <table className="rpt-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Visits</th>
                  <th>Spend</th>
                </tr>
              </thead>
              <tbody>
                {customerWiseData.map((c, i) => (
                  <tr key={i}>
                    <td>
                      <strong>#{i+1} {c.name}</strong>
                      <div className="rpt-sub-cat">{c.mobile}</div>
                    </td>
                    <td>{c.visits}</td>
                    <td className="green-txt"><strong>₹{c.totalSpend}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 8. Profit & Expense Summary */}
        {activeReportTab === 'PROFIT' && (
          <div className="report-table-view">
            <div className="profit-summary-box">
              <div className="p-row">
                <span>Net Sales Revenue</span>
                <strong className="green-txt">+ {formatRupee(totalRevenue)}</strong>
              </div>
              <div className="p-row">
                <span>Operating Expenses</span>
                <strong className="red-txt">- {formatRupee(totalExpenses)}</strong>
              </div>
              <div className="p-row grand-profit">
                <span>Net Profit</span>
                <strong className={netProfit >= 0 ? 'green-txt' : 'red-txt'}>{formatRupee(netProfit)}</strong>
              </div>
              <p className="profit-margin-pill">
                Margin: <strong>{totalRevenue ? Math.round((netProfit / totalRevenue) * 100) : 0}%</strong>
              </p>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .reports-suite-container { display: flex; flex-direction: column; gap: 12px; }
        .reports-header-card { background: white; padding: 14px; border-radius: 16px; border: 1px solid #E2E8F0; display: flex; flex-direction: column; gap: 12px; }
        .r-header-title { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
        .r-header-title h2 { font-size: 1.15rem; font-weight: 800; color: #0F172A; margin: 0; }

        .date-filter-group { display: grid; grid-template-columns: repeat(4, 1fr); background: #F1F5F9; padding: 3px; border-radius: 11px; gap: 3px; }
        .date-filter-group button { border: none; background: transparent; padding: 7px 4px; border-radius: 8px; font-weight: 700; font-size: 0.74rem; color: #475569; cursor: pointer; white-space: nowrap; }
        .date-filter-group button.active { background: white; color: #0F172A; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
        .btn-export-csv { background: #EA580C; color: white; border: none; padding: 7px 12px; border-radius: 50px; font-weight: 700; font-size: 0.75rem; display: inline-flex; align-items: center; gap: 5px; cursor: pointer; white-space: nowrap; flex-shrink: 0; }

        .kpi-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
        @media (max-width: 720px) {
          .kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        }
        .kpi-card { border-radius: 14px; padding: 12px; display: flex; flex-direction: column; gap: 2px; border: 1px solid transparent; min-width: 0; }
        .kpi-card.green { background: #F0FDF4; border-color: #DCFCE7; color: #166534; }
        .kpi-card.blue { background: #EFF6FF; border-color: #BFDBFE; color: #1E40AF; }
        .kpi-card.orange { background: #FFF7ED; border-color: #FFEDD5; color: #C2410C; }
        .kpi-card.purple { background: #F3E8FF; border-color: #E9D5FF; color: #6B21A8; }

        .kpi-top-line { display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 4px; }
        .kpi-icon { width: 26px; height: 26px; border-radius: 8px; background: rgba(255,255,255,0.85); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .kpi-card span { font-size: 0.74rem; font-weight: 700; opacity: 0.85; }
        .kpi-card h3 { font-size: 1.25rem; font-weight: 800; margin: 0; font-variant-numeric: tabular-nums; line-height: 1.2; }
        .kpi-card small { font-size: 0.7rem; opacity: 0.8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

        .report-content-card { background: white; padding: 14px; border-radius: 16px; border: 1px solid #E2E8F0; overflow-x: auto; }
        .report-card-topbar { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px; }
        .report-card-topbar h3 { font-size: 1rem; font-weight: 800; color: #0F172A; margin: 0; }
        .report-type-select { height: 34px; padding: 0 10px; border-radius: 10px; border: 1px solid #CBD5E1; background: #F8FAFC; color: #0F172A; font-family: inherit; font-size: 0.78rem; font-weight: 700; cursor: pointer; outline: none; flex-shrink: 0; }

        .rpt-table { width: 100%; border-collapse: collapse; text-align: left; font-size: 0.82rem; font-variant-numeric: tabular-nums; }
        .rpt-table th { background: #F8FAFC; padding: 9px 8px; border-bottom: 1.5px solid #E2E8F0; color: #64748B; font-weight: 700; font-size: 0.74rem; }
        .rpt-table td { padding: 10px 8px; border-bottom: 1px solid #F1F5F9; color: #1E293B; }
        .rpt-sub-cat { font-size: 0.7rem; color: #64748B; }
        .green-txt { color: #16A34A; }
        .red-txt { color: #DC2626; }
        .orange-txt { color: #EA580C; }

        .cat-chip { background: #F1F5F9; padding: 4px 10px; border-radius: 50px; font-size: 0.75rem; font-weight: 600; color: #475569; }

        .cat-progress-list { display: flex; flex-direction: column; gap: 14px; }
        .cat-bar-item { display: flex; flex-direction: column; gap: 5px; }
        .cat-bar-header { display: flex; justify-content: space-between; font-size: 0.82rem; color: #334155; }
        .progress-bg { background: #F1F5F9; height: 10px; border-radius: 50px; overflow: hidden; }
        .progress-fill { background: #EA580C; height: 100%; border-radius: 50px; }

        .payment-cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; }
        .payment-kpi-card { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 14px; padding: 14px; text-align: center; }
        .p-method { font-weight: 800; text-transform: uppercase; color: #475569; font-size: 0.78rem; }
        .p-amount { font-size: 1.35rem; font-weight: 800; color: #0F172A; margin: 6px 0 2px; font-variant-numeric: tabular-nums; }

        .profit-summary-box { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 14px; padding: 16px; max-width: 500px; display: flex; flex-direction: column; gap: 12px; }
        .p-row { display: flex; justify-content: space-between; font-size: 0.9rem; color: #334155; }
        .grand-profit { border-top: 1.5px dashed #CBD5E1; padding-top: 12px; font-size: 1.05rem; font-weight: 800; }
        .profit-margin-pill { background: #DCFCE7; color: #166534; padding: 7px 12px; border-radius: 10px; font-weight: 700; font-size: 0.82rem; text-align: center; margin: 0; }
      `}</style>
    </div>
  );
};
