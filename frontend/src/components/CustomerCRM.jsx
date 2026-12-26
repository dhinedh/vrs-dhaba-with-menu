import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Search, 
  Phone, 
  Plus, 
  Calendar, 
  Award, 
  TrendingUp, 
  ShoppingBag, 
  MessageSquare, 
  Download, 
  Star, 
  Clock, 
  Heart, 
  Tag, 
  X, 
  Edit3, 
  CheckCircle2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CustomerCRM = ({ customers = [], orders = [], onSaveCustomer, onSendWhatsApp }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTag, setFilterTag] = useState('ALL'); // ALL, VIP, INACTIVE, BIRTHDAY
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    birthday: '',
    anniversary: '',
    notes: '',
    tags: 'Regular'
  });

  // Calculate customer insights from orders dynamically if not already computed
  const customerListWithStats = useMemo(() => {
    // Map mobile -> order history
    const customerOrdersMap = {};
    orders.forEach(o => {
      const mob = o.customerMobile || (o.notes && o.notes.match(/\d{10}/)?.[0]);
      if (mob) {
        if (!customerOrdersMap[mob]) customerOrdersMap[mob] = [];
        customerOrdersMap[mob].push(o);
      }
    });

    // Merge existing stored customers with orders
    const allMobiles = new Set([
      ...customers.map(c => c.mobile),
      ...Object.keys(customerOrdersMap)
    ]);

    return Array.from(allMobiles).map(mob => {
      const existing = customers.find(c => c.mobile === mob) || {};
      const mobOrders = customerOrdersMap[mob] || [];

      const totalSpendFromOrders = mobOrders.reduce((sum, o) => sum + (o.netTotal || o.total || 0), 0);
      const totalSpend = Math.max(existing.totalSpend || 0, totalSpendFromOrders);
      const visitCount = Math.max(existing.totalVisits || 0, mobOrders.length);

      // Compute favourite items
      const itemCounts = {};
      mobOrders.forEach(o => {
        if (o.items && Array.isArray(o.items)) {
          o.items.forEach(item => {
            const key = item.name;
            itemCounts[key] = (itemCounts[key] || 0) + (item.quantity || 1);
          });
        }
      });

      const favourites = Object.entries(itemCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([name, qty]) => ({ name, qty }));

      // Last visit
      let lastVisit = existing.lastVisit ? new Date(existing.lastVisit) : null;
      if (mobOrders.length > 0) {
        const latestOrderTime = new Date(mobOrders[0].timestamp || mobOrders[0].created_at);
        if (!lastVisit || latestOrderTime > lastVisit) {
          lastVisit = latestOrderTime;
        }
      }

      // Determine tier
      let tier = 'Bronze';
      if (totalSpend >= 5000) tier = 'VIP Gold';
      else if (totalSpend >= 2000) tier = 'Silver';

      return {
        id: existing.id || mob,
        name: existing.name || mobOrders[0]?.customerName || 'Customer',
        mobile: mob,
        email: existing.email || '',
        birthday: existing.birthday || '',
        anniversary: existing.anniversary || '',
        notes: existing.notes || '',
        tags: existing.tags || ['Regular'],
        totalSpend,
        totalVisits: visitCount,
        lastVisit: lastVisit ? lastVisit.toISOString() : new Date().toISOString(),
        favourites,
        orderHistory: mobOrders,
        tier
      };
    });
  }, [customers, orders]);

  // Filter logic
  const filteredCustomers = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();

    return customerListWithStats.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            c.mobile.includes(searchTerm);

      if (!matchesSearch) return false;

      if (filterTag === 'VIP') return c.totalSpend >= 3000 || c.tier.includes('VIP');
      if (filterTag === 'INACTIVE') {
        if (!c.lastVisit) return false;
        const daysDiff = (now - new Date(c.lastVisit)) / (1000 * 60 * 60 * 24);
        return daysDiff >= 30;
      }
      if (filterTag === 'BIRTHDAY') {
        if (!c.birthday) return false;
        const bdayMonth = new Date(c.birthday).getMonth();
        return bdayMonth === currentMonth;
      }
      return true;
    });
  }, [customerListWithStats, searchTerm, filterTag]);

  const handleOpenAdd = (cust = null) => {
    if (cust) {
      setEditingCustomer(cust);
      setFormData({
        name: cust.name,
        mobile: cust.mobile,
        email: cust.email || '',
        birthday: cust.birthday || '',
        anniversary: cust.anniversary || '',
        notes: cust.notes || '',
        tags: Array.isArray(cust.tags) ? cust.tags.join(', ') : 'Regular'
      });
    } else {
      setEditingCustomer(null);
      setFormData({
        name: '',
        mobile: '',
        email: '',
        birthday: '',
        anniversary: '',
        notes: '',
        tags: 'Regular'
      });
    }
    setShowAddModal(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.mobile || formData.mobile.length < 10) {
      alert('Please enter a valid 10-digit customer mobile number');
      return;
    }
    const updated = {
      id: editingCustomer ? editingCustomer.id : Date.now().toString(),
      name: formData.name || 'Customer',
      mobile: formData.mobile,
      email: formData.email,
      birthday: formData.birthday,
      anniversary: formData.anniversary,
      notes: formData.notes,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      totalSpend: editingCustomer ? editingCustomer.totalSpend : 0,
      totalVisits: editingCustomer ? editingCustomer.totalVisits : 1,
      lastVisit: editingCustomer ? editingCustomer.lastVisit : new Date().toISOString()
    };
    onSaveCustomer(updated);
    setShowAddModal(false);
  };

  const exportCSV = () => {
    const headers = ['Name', 'Mobile', 'Total Spend (₹)', 'Total Visits', 'Last Visit', 'Tier', 'Birthday'];
    const rows = filteredCustomers.map(c => [
      `"${c.name}"`,
      `"${c.mobile}"`,
      c.totalSpend,
      c.totalVisits,
      new Date(c.lastVisit).toLocaleDateString(),
      `"${c.tier}"`,
      `"${c.birthday || ''}"`
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ABC_Restaurant_Customers_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="crm-container">
      {/* Header Bar */}
      <div className="crm-header-card">
        <div className="crm-title-group">
          <div className="crm-heading">
            <div className="crm-title-row">
              <h3>Customers</h3>
              <span className="crm-count-pill">{customerListWithStats.length}</span>
            </div>
          </div>
          <div className="crm-top-actions">
            <button className="btn-export" onClick={exportCSV} title="Export customer data to CSV">
              <Download size={14} /> CSV
            </button>
            <button className="btn-add-cust" onClick={() => handleOpenAdd()}>
              <Plus size={14} /> Add
            </button>
          </div>
        </div>

        {/* 2x2 KPI Grid (clickable quick filters) */}
        <div className="crm-stats-grid">
          <button type="button" className={`crm-stat-item ${filterTag === 'ALL' ? 'kpi-selected' : ''}`} onClick={() => setFilterTag('ALL')}>
            <div className="stat-icon purple"><Users size={16} /></div>
            <div className="stat-meta">
              <span className="stat-label">Total</span>
              <strong className="stat-value">{customerListWithStats.length}</strong>
            </div>
          </button>
          <button type="button" className={`crm-stat-item ${filterTag === 'VIP' ? 'kpi-selected' : ''}`} onClick={() => setFilterTag(filterTag === 'VIP' ? 'ALL' : 'VIP')}>
            <div className="stat-icon gold"><Award size={16} /></div>
            <div className="stat-meta">
              <span className="stat-label">VIP</span>
              <strong className="stat-value">{customerListWithStats.filter(c => c.totalSpend >= 3000).length}</strong>
            </div>
          </button>
          <div className="crm-stat-item static-kpi">
            <div className="stat-icon green"><TrendingUp size={16} /></div>
            <div className="stat-meta">
              <span className="stat-label">Avg Spend</span>
              <strong className="stat-value">
                ₹{customerListWithStats.length ? Math.round(customerListWithStats.reduce((a,b)=>a+b.totalSpend,0) / customerListWithStats.length) : 0}
              </strong>
            </div>
          </div>
          <button type="button" className={`crm-stat-item ${filterTag === 'INACTIVE' ? 'kpi-selected' : ''}`} onClick={() => setFilterTag(filterTag === 'INACTIVE' ? 'ALL' : 'INACTIVE')}>
            <div className="stat-icon orange"><Clock size={16} /></div>
            <div className="stat-meta">
              <span className="stat-label">Inactive</span>
              <strong className="stat-value">{customerListWithStats.filter(c => {
                const diff = (new Date() - new Date(c.lastVisit)) / (1000*60*60*24);
                return diff >= 30;
              }).length}</strong>
            </div>
          </button>
        </div>

        {/* Single-line Search and Filter */}
        <div className="crm-filter-bar">
          <div className="crm-search-box">
            <Search size={15} color="#94A3B8" />
            <input 
              type="text" 
              placeholder="Search name / phone" 
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)} 
            />
          </div>
          <select
            className="crm-filter-select"
            value={filterTag}
            onChange={e => setFilterTag(e.target.value)}
            aria-label="Filter customers"
          >
            <option value="ALL">All ({customerListWithStats.length})</option>
            <option value="VIP">VIP</option>
            <option value="INACTIVE">Inactive</option>
            <option value="BIRTHDAY">Birthdays</option>
          </select>
        </div>
      </div>

      {/* Customer List Grid / Table */}
      <div className="customer-grid">
        {filteredCustomers.length === 0 ? (
          <div className="empty-crm">
            <Users size={48} color="#CCC" />
            <p>No customers found matching your search criteria.</p>
          </div>
        ) : (
          filteredCustomers.map(cust => (
            <motion.div key={cust.mobile} layout className="cust-card" onClick={() => setSelectedCustomer(cust)}>
              <div className="cust-card-header">
                <div className="avatar-circle">
                  {cust.name ? cust.name.charAt(0).toUpperCase() : 'C'}
                </div>
                <div className="cust-header-info">
                  <h4>{cust.name}</h4>
                  <a
                    href={`tel:${cust.mobile}`}
                    className="cust-phone"
                    onClick={e => e.stopPropagation()}
                  >
                    <Phone size={12} /> {cust.mobile}
                  </a>
                </div>
                <span className={`tier-badge ${cust.tier.toLowerCase().replace(' ', '-')}`}>
                  {cust.tier}
                </span>
              </div>

              <div className="cust-card-stats">
                <div className="c-stat">
                  <span>Total Spend</span>
                  <strong>₹{cust.totalSpend}</strong>
                </div>
                <div className="c-stat">
                  <span>Visits</span>
                  <strong>{cust.totalVisits}</strong>
                </div>
                <div className="c-stat">
                  <span>Last Visit</span>
                  <strong>{cust.lastVisit ? new Date(cust.lastVisit).toLocaleDateString() : 'N/A'}</strong>
                </div>
              </div>

              {cust.favourites && cust.favourites.length > 0 && (
                <div className="cust-favourites-chips">
                  <Heart size={12} color="#E8621A" />
                  <span>Favs: {cust.favourites.map(f => f.name).join(', ')}</span>
                </div>
              )}

              <div className="cust-card-actions" onClick={e => e.stopPropagation()}>
                <button className="btn-wa" onClick={() => onSendWhatsApp && onSendWhatsApp(cust, 'WELCOME')}>
                  <MessageSquare size={14} /> WhatsApp
                </button>
                <button className="btn-edit-sm" onClick={() => handleOpenAdd(cust)}>
                  <Edit3 size={14} /> Edit
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Customer Detail Drawer / Modal */}
      <AnimatePresence>
        {selectedCustomer && (
          <div className="crm-modal-bg" onClick={() => setSelectedCustomer(null)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="crm-detail-modal"
              onClick={e => e.stopPropagation()}
            >
              <div className="modal-top">
                <div className="top-cust-info">
                  <div className="big-avatar">
                    {selectedCustomer.name ? selectedCustomer.name.charAt(0).toUpperCase() : 'C'}
                  </div>
                  <div>
                    <h3>{selectedCustomer.name}</h3>
                    <p><Phone size={14} /> {selectedCustomer.mobile} {selectedCustomer.email ? `• ${selectedCustomer.email}` : ''}</p>
                  </div>
                </div>
                <button className="close-btn" onClick={() => setSelectedCustomer(null)}><X size={20}/></button>
              </div>

              <div className="modal-body-grid">
                {/* Left Column: Stats & Favourites */}
                <div className="detail-col">
                  <div className="info-card">
                    <h4>Customer Profile Summary</h4>
                    <div className="info-row"><span>Loyalty Tier</span><strong className="orange-text">{selectedCustomer.tier}</strong></div>
                    <div className="info-row"><span>Total Revenue</span><strong>₹{selectedCustomer.totalSpend}</strong></div>
                    <div className="info-row"><span>Total Visits</span><strong>{selectedCustomer.totalVisits} visits</strong></div>
                    <div className="info-row"><span>First Visit</span><span>{new Date(selectedCustomer.lastVisit).toLocaleDateString()}</span></div>
                    <div className="info-row"><span>Last Visit</span><span>{new Date(selectedCustomer.lastVisit).toLocaleString()}</span></div>
                    {selectedCustomer.birthday && <div className="info-row"><span>Birthday</span><span>🎂 {selectedCustomer.birthday}</span></div>}
                    {selectedCustomer.notes && <div className="info-row"><span>Notes</span><span>{selectedCustomer.notes}</span></div>}
                  </div>

                  <div className="info-card">
                    <h4><Heart size={16} color="#E8621A" /> Favourite Items Ordered</h4>
                    {selectedCustomer.favourites && selectedCustomer.favourites.length > 0 ? (
                      <div className="fav-list">
                        {selectedCustomer.favourites.map((fav, i) => (
                          <div key={i} className="fav-item-row">
                            <span>#{i+1} {fav.name}</span>
                            <span className="qty-tag">{fav.qty} times</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="small-text">No order history available yet.</p>
                    )}
                  </div>

                  <div className="wa-quick-actions">
                    <h4>📢 Trigger WhatsApp Message</h4>
                    <div className="wa-btn-grid">
                      <button onClick={() => onSendWhatsApp(selectedCustomer, 'THANK_YOU')}>🙏 Thank You</button>
                      <button onClick={() => onSendWhatsApp(selectedCustomer, 'OFFERS')}>🏷️ Send Offer</button>
                      <button onClick={() => onSendWhatsApp(selectedCustomer, 'BIRTHDAY')}>🎂 Birthday Wish</button>
                      <button onClick={() => onSendWhatsApp(selectedCustomer, 'RE_ENGAGE')}>🔄 Re-engage</button>
                    </div>
                  </div>
                </div>

                {/* Right Column: Order History Timeline */}
                <div className="detail-col">
                  <div className="info-card history-card">
                    <h4><ShoppingBag size={16} /> Visit & Order History ({selectedCustomer.orderHistory.length})</h4>
                    <div className="timeline-list">
                      {selectedCustomer.orderHistory.length === 0 ? (
                        <p className="small-text">No orders recorded for this mobile number yet.</p>
                      ) : (
                        selectedCustomer.orderHistory.map((ord, idx) => (
                          <div key={ord.id || idx} className="timeline-item">
                            <div className="timeline-badge">#{ord.id}</div>
                            <div className="timeline-content">
                              <div className="t-top">
                                <strong>Table {ord.tableNumber || 'Takeaway'}</strong>
                                <span className="t-amount">₹{ord.netTotal || ord.total}</span>
                              </div>
                              <div className="t-date">{new Date(ord.timestamp || ord.created_at || Date.now()).toLocaleString()}</div>
                              <div className="t-items">
                                {ord.items?.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add / Edit Customer Form Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="crm-modal-bg" onClick={() => setShowAddModal(false)}>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="crm-form-modal"
              onClick={e => e.stopPropagation()}
            >
              <div className="modal-header">
                <h3>{editingCustomer ? 'Edit Customer Details' : 'Add New Customer Profile'}</h3>
                <button onClick={() => setShowAddModal(false)}><X size={18}/></button>
              </div>
              <form onSubmit={handleFormSubmit} className="crm-form">
                <div className="form-row-2">
                  <div>
                    <label>Customer Name *</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Ramesh Kumar" 
                      value={formData.name} 
                      onChange={e => setFormData({...formData, name: e.target.value})} 
                      required 
                    />
                  </div>
                  <div>
                    <label>Mobile Number * (10 Digits)</label>
                    <input 
                      type="tel" 
                      placeholder="e.g. 9000000000" 
                      value={formData.mobile} 
                      onChange={e => setFormData({...formData, mobile: e.target.value})} 
                      required 
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div>
                    <label>Email Address</label>
                    <input 
                      type="email" 
                      placeholder="customer@abcrestaurant.demo" 
                      value={formData.email} 
                      onChange={e => setFormData({...formData, email: e.target.value})} 
                    />
                  </div>
                  <div>
                    <label>Birthday (YYYY-MM-DD)</label>
                    <input 
                      type="date" 
                      value={formData.birthday} 
                      onChange={e => setFormData({...formData, birthday: e.target.value})} 
                    />
                  </div>
                </div>

                <div className="form-row-1">
                  <label>Tags (Comma separated)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Regular, VIP, Weekend Guest" 
                    value={formData.tags} 
                    onChange={e => setFormData({...formData, tags: e.target.value})} 
                  />
                </div>

                <div className="form-row-1">
                  <label>Customer Notes & Preferences</label>
                  <textarea 
                    placeholder="e.g. Prefers less spicy, regular table 5..." 
                    value={formData.notes} 
                    onChange={e => setFormData({...formData, notes: e.target.value})} 
                  />
                </div>

                <div className="form-actions">
                  <button type="button" className="btn-cancel" onClick={() => setShowAddModal(false)}>Cancel</button>
                  <button type="submit" className="btn-save">Save Customer Profile</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .crm-container { display: flex; flex-direction: column; gap: 12px; font-family: inherit; max-width: 100%; overflow-x: hidden; }
        .crm-container h2, .crm-container h3, .crm-container h4 { font-family: inherit; }
        .crm-header-card { background: white; border-radius: 16px; padding: 14px; box-shadow: 0 2px 10px rgba(0,0,0,0.03); border: 1px solid #EEF2F6; display: flex; flex-direction: column; gap: 12px; }
        .crm-title-group { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
        .crm-heading { min-width: 0; flex: 1; }
        .crm-title-row { display: flex; align-items: center; gap: 8px; }
        .crm-title-row h3 { font-size: 1.05rem; font-weight: 800; color: #0F172A; margin: 0; }
        .crm-count-pill { background: #F1F5F9; color: #475569; padding: 2px 8px; border-radius: 999px; font-size: 0.72rem; font-weight: 700; }
        .crm-heading p { color: #64748B; font-size: 0.76rem; margin: 2px 0 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .crm-top-actions { display: flex; gap: 6px; flex-shrink: 0; }

        .btn-export { background: #F8FAFC; border: 1px solid #E2E8F0; color: #334155; padding: 7px 11px; border-radius: 10px; font-weight: 700; font-size: 0.78rem; display: inline-flex; align-items: center; gap: 5px; cursor: pointer; white-space: nowrap; }
        .btn-add-cust { background: #E8621A; color: white; border: none; padding: 7px 12px; border-radius: 10px; font-weight: 700; font-size: 0.78rem; display: inline-flex; align-items: center; gap: 5px; cursor: pointer; white-space: nowrap; }

        .crm-stats-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        @media (min-width: 768px) { .crm-stats-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
        .crm-stat-item { background: #F8FAFC; border-radius: 12px; padding: 9px 10px; display: flex; align-items: center; gap: 9px; border: 1.5px solid #E2E8F0; min-width: 0; text-align: left; font-family: inherit; cursor: pointer; width: 100%; transition: border-color 0.15s, background 0.15s; }
        .crm-stat-item.static-kpi { cursor: default; }
        .crm-stat-item.kpi-selected { border-color: #E8621A; background: #FFFBF7; }
        .stat-icon { width: 32px; height: 32px; border-radius: 9px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .stat-icon.purple { background: #F3E8FF; color: #9333EA; }
        .stat-icon.gold { background: #FEF3C7; color: #D97706; }
        .stat-icon.green { background: #DCFCE7; color: #16A34A; }
        .stat-icon.orange { background: #FFEDD5; color: #EA580C; }
        .stat-meta { min-width: 0; display: flex; flex-direction: column; }
        .stat-label { font-size: 0.66rem; color: #64748B; font-weight: 700; text-transform: uppercase; letter-spacing: 0.3px; }
        .stat-value { font-size: 1.12rem; font-weight: 800; color: #0F172A; line-height: 1.15; font-variant-numeric: tabular-nums; }

        .crm-filter-bar { display: flex; align-items: center; gap: 8px; }
        .crm-search-box { display: flex; align-items: center; gap: 7px; background: #F8FAFC; border: 1.5px solid #E2E8F0; padding: 7px 11px; border-radius: 10px; flex: 1; min-width: 0; }
        .crm-search-box input { border: none; background: transparent; width: 100%; min-width: 0; outline: none; font-size: 0.82rem; color: #0F172A; font-weight: 600; }
        .crm-filter-select { height: 35px; max-width: 106px; border-radius: 10px; border: 1.5px solid #E2E8F0; background: #FFFFFF; padding: 0 8px; font-size: 0.76rem; font-weight: 700; color: #1E293B; outline: none; flex-shrink: 0; cursor: pointer; }

        .customer-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 10px; }
        @media (max-width: 480px) { .customer-grid { grid-template-columns: 1fr; } }
        .empty-crm { grid-column: 1 / -1; background: white; padding: 36px 20px; text-align: center; border-radius: 16px; color: #64748B; border: 1px solid #EEF2F6; }

        .cust-card { background: white; border-radius: 14px; padding: 14px; border: 1px solid #EEF2F6; box-shadow: 0 2px 8px rgba(0,0,0,0.03); cursor: pointer; transition: all 0.2s; display: flex; flex-direction: column; gap: 10px; }
        .cust-card:hover { border-color: #E8621A; box-shadow: 0 6px 18px rgba(0,0,0,0.06); }
        .cust-card-header { display: flex; align-items: center; gap: 10px; }
        .avatar-circle { width: 38px; height: 38px; border-radius: 50%; background: #FFF2EA; color: #E8621A; font-weight: 800; display: flex; align-items: center; justify-content: center; font-size: 1rem; flex-shrink: 0; }
        .cust-header-info { flex: 1; min-width: 0; }
        .cust-header-info h4 { font-size: 0.94rem; font-weight: 800; color: #0F172A; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .cust-phone { font-size: 0.76rem; color: #64748B; display: inline-flex; align-items: center; gap: 4px; margin-top: 2px; text-decoration: none; }
        .cust-phone:hover { color: #E8621A; }

        .tier-badge { font-size: 0.66rem; font-weight: 800; padding: 3px 8px; border-radius: 999px; text-transform: uppercase; flex-shrink: 0; }
        .tier-badge.vip-gold { background: #FEF3C7; color: #B45309; }
        .tier-badge.silver { background: #F1F5F9; color: #475569; }
        .tier-badge.bronze { background: #FFF7ED; color: #C2410C; }

        .cust-card-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; background: #F8FAFC; padding: 8px 10px; border-radius: 10px; font-size: 0.76rem; }
        .c-stat { display: flex; flex-direction: column; min-width: 0; }
        .c-stat span { color: #64748B; font-size: 0.66rem; font-weight: 600; }
        .c-stat strong { font-size: 0.86rem; color: #0F172A; font-weight: 800; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

        .cust-favourites-chips { font-size: 0.72rem; color: #475569; background: #FFF7F2; padding: 6px 10px; border-radius: 8px; display: flex; align-items: center; gap: 6px; }

        .cust-card-actions { display: flex; gap: 8px; }
        .btn-wa { flex: 1; background: #25D366; color: white; border: none; padding: 8px; border-radius: 9px; font-weight: 700; font-size: 0.78rem; display: flex; align-items: center; justify-content: center; gap: 5px; cursor: pointer; }
        .btn-edit-sm { background: #F1F5F9; border: none; padding: 8px 12px; border-radius: 9px; color: #334155; font-weight: 700; font-size: 0.78rem; display: flex; align-items: center; gap: 4px; cursor: pointer; }

        .crm-modal-bg { position: fixed; top:0; bottom:0; left:0; right:0; background: rgba(15,23,42,0.55); z-index: 2500; display: flex; align-items: center; justify-content: center; padding: 14px; }
        .crm-detail-modal { background: white; width: 100%; max-width: 820px; max-height: 90vh; border-radius: 18px; overflow-y: auto; padding: 18px; display: flex; flex-direction: column; gap: 16px; }
        .modal-top { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #EEF2F6; padding-bottom: 12px; }
        .top-cust-info { display: flex; align-items: center; gap: 12px; min-width: 0; }
        .big-avatar { width: 46px; height: 46px; border-radius: 50%; background: #E8621A; color: white; font-weight: 800; font-size: 1.3rem; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .close-btn { background: #F1F5F9; border: none; padding: 7px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; }

        .modal-body-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        @media (max-width: 768px) { .modal-body-grid { grid-template-columns: 1fr; } }
        .detail-col { display: flex; flex-direction: column; gap: 12px; }
        .info-card { background: #F8FAFC; padding: 14px; border-radius: 14px; border: 1px solid #EEF2F6; display: flex; flex-direction: column; gap: 8px; }
        .info-card h4 { font-size: 0.9rem; color: #0F172A; display: flex; align-items: center; gap: 8px; border-bottom: 1px solid #E2E8F0; padding-bottom: 6px; margin: 0; }
        .info-row { display: flex; justify-content: space-between; gap: 8px; font-size: 0.82rem; color: #475569; }
        .orange-text { color: #E8621A; }

        .fav-list { display: flex; flex-direction: column; gap: 6px; }
        .fav-item-row { display: flex; justify-content: space-between; font-size: 0.82rem; background: white; padding: 7px 10px; border-radius: 8px; border: 1px solid #EEF2F6; }
        .qty-tag { background: #FFF2EA; color: #E8621A; font-weight: 700; padding: 2px 8px; border-radius: 4px; font-size: 0.72rem; }

        .wa-quick-actions { background: #F0FDF4; border: 1px solid #DCFCE7; padding: 14px; border-radius: 14px; }
        .wa-quick-actions h4 { color: #166534; font-size: 0.86rem; margin: 0 0 8px; }
        .wa-btn-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        .wa-btn-grid button { background: white; border: 1px solid #BBF7D0; color: #15803D; padding: 9px; border-radius: 9px; font-weight: 700; font-size: 0.78rem; cursor: pointer; }
        .wa-btn-grid button:hover { background: #25D366; color: white; }

        .history-card { max-height: 360px; overflow-y: auto; }
        .timeline-list { display: flex; flex-direction: column; gap: 10px; margin-top: 4px; }
        .timeline-item { display: flex; gap: 10px; background: white; padding: 10px; border-radius: 10px; border: 1px solid #EEF2F6; }
        .timeline-badge { background: #E8621A; color: white; font-weight: 800; font-size: 0.72rem; padding: 3px 7px; border-radius: 6px; height: max-content; }
        .timeline-content { flex: 1; min-width: 0; }
        .t-top { display: flex; justify-content: space-between; font-size: 0.82rem; }
        .t-amount { font-weight: 800; color: #16A34A; }
        .t-date { font-size: 0.68rem; color: #64748B; margin-bottom: 3px; }
        .t-items { font-size: 0.74rem; color: #475569; }

        .crm-form-modal { background: white; width: 100%; max-width: 480px; max-height: 90vh; overflow-y: auto; border-radius: 18px; padding: 18px; }
        .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
        .modal-header h3 { font-size: 1rem; font-weight: 800; margin: 0; color: #0F172A; }
        .modal-header button { background: #F1F5F9; border: none; padding: 6px; border-radius: 50%; cursor: pointer; display: flex; }
        .crm-form { display: flex; flex-direction: column; gap: 12px; }
        .form-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        @media (max-width: 480px) { .form-row-2 { grid-template-columns: 1fr; } }
        .crm-form label { font-size: 0.76rem; font-weight: 700; color: #334155; display: block; margin-bottom: 4px; }
        .crm-form input, .crm-form textarea { width: 100%; box-sizing: border-box; padding: 9px 10px; border-radius: 9px; border: 1.5px solid #E2E8F0; outline: none; font-family: inherit; font-size: 0.86rem; }
        .crm-form textarea { height: 68px; resize: vertical; }
        .form-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 6px; }
        .btn-cancel { background: #F1F5F9; border: none; padding: 9px 16px; border-radius: 9px; font-weight: 700; font-size: 0.82rem; color: #475569; cursor: pointer; }
        .btn-save { background: #E8621A; color: white; border: none; padding: 9px 18px; border-radius: 9px; font-weight: 700; font-size: 0.82rem; cursor: pointer; }
      `}</style>
    </div>
  );
};
