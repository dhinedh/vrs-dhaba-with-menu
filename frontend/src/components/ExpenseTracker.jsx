import React, { useState } from 'react';
import { Wallet, Plus, Trash2, Calendar, Tag, FileText, ArrowDownCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const INITIAL_EXPENSES = [
  { id: "EXP-1", category: "Vegetables", amount: 1200, notes: "Tomatoes, Onions, Paneer", date: "2026-08-17" },
  { id: "EXP-2", category: "Meat", amount: 3500, notes: "Fresh Chicken & Mutton supply", date: "2026-08-17" },
  { id: "EXP-3", category: "Gas", amount: 1800, notes: "Commercial LPG Cylinder refill", date: "2026-08-16" }
];

export const ExpenseTracker = ({ expenses = INITIAL_EXPENSES, onAddExpense, onDeleteExpense }) => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    category: 'Vegetables',
    amount: '',
    notes: '',
    date: new Date().toISOString().slice(0, 10)
  });

  const categories = ['Vegetables', 'Meat', 'Gas', 'Rent', 'Staff Salary', 'Grocery & Spices', 'Electricity & Water', 'Others'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      alert("Please enter a valid expense amount!");
      return;
    }

    const newExp = {
      id: "EXP-" + Date.now(),
      category: formData.category,
      amount: parseFloat(formData.amount),
      notes: formData.notes,
      date: formData.date
    };

    onAddExpense(newExp);
    setShowModal(false);
    setFormData({
      category: 'Vegetables',
      amount: '',
      notes: '',
      date: new Date().toISOString().slice(0, 10)
    });
  };

  const totalExpense = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);

  return (
    <div className="expense-container">
      {/* Compact Header & Summary Card */}
      <div className="expense-header-card">
        <div className="expense-top-row">
          <div className="expense-title-wrap">
            <h3>Expenses</h3>
            <span className="exp-count-pill">{expenses.length}</span>
          </div>
          <button className="btn-add-exp" onClick={() => setShowModal(true)}>
            <Plus size={14} /> Add Expense
          </button>
        </div>

        <div className="expense-summary-grid">
          <div className="expense-stat-box">
            <div className="e-stat-icon">
              <ArrowDownCircle size={18} color="#DC2626" />
            </div>
            <div>
              <span>Total Spent</span>
              <strong>₹{totalExpense.toLocaleString('en-IN')}</strong>
            </div>
          </div>
          <div className="expense-stat-box">
            <div className="e-stat-icon neutral">
              <Wallet size={17} color="#0284C7" />
            </div>
            <div>
              <span>Entries</span>
              <strong style={{ color: '#0F172A' }}>{expenses.length}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Expense List */}
      <div className="expense-list-card">
        <div className="exp-list-head">
          <h4>Recent Entries</h4>
        </div>
        {expenses.length === 0 ? (
          <p className="empty-msg">No expenses recorded yet.</p>
        ) : (
          <div className="expense-items-list">
            {expenses.map(exp => (
              <div key={exp.id} className="exp-item-row">
                <div className="exp-item-left">
                  <div className="exp-item-meta">
                    <span className="exp-cat-badge">{exp.category}</span>
                    <span className="exp-date-txt">{new Date(exp.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                  </div>
                  <p className="exp-note-txt">{exp.notes || 'No description'}</p>
                </div>
                <div className="exp-item-right">
                  <strong className="exp-amt">₹{Number(exp.amount || 0).toLocaleString('en-IN')}</strong>
                  <button className="btn-del-exp" onClick={() => onDeleteExpense(exp.id)} title="Delete entry">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="exp-modal-bg" onClick={() => setShowModal(false)}>
          <div className="exp-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Add Expense</h3>
              <button type="button" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <form onSubmit={handleSubmit} className="exp-form">
              <div className="form-group">
                <label>Category *</label>
                <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Amount (₹) *</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 1500" 
                    value={formData.amount} 
                    onChange={e => setFormData({...formData, amount: e.target.value})} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Date *</label>
                  <input 
                    type="date" 
                    value={formData.date} 
                    onChange={e => setFormData({...formData, date: e.target.value})} 
                    required 
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Notes</label>
                <input 
                  type="text" 
                  placeholder="e.g. 50kg chicken, oil tins..." 
                  value={formData.notes} 
                  onChange={e => setFormData({...formData, notes: e.target.value})} 
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn-sec" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-pri">Save Expense</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .expense-container { display: flex; flex-direction: column; gap: 12px; font-family: inherit; }
        .expense-container h3, .expense-container h4 { font-family: inherit; }

        .expense-header-card { background: white; padding: 14px; border-radius: 16px; border: 1px solid #EEF2F6; display: flex; flex-direction: column; gap: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.03); }
        .expense-top-row { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
        .expense-title-wrap { display: flex; align-items: center; gap: 8px; }
        .expense-title-wrap h3 { font-size: 1.05rem; font-weight: 800; color: #0F172A; margin: 0; }
        .exp-count-pill { background: #F1F5F9; color: #475569; padding: 2px 8px; border-radius: 999px; font-size: 0.72rem; font-weight: 700; }
        .btn-add-exp { background: #E8621A; color: white; border: none; padding: 8px 12px; border-radius: 10px; font-size: 0.78rem; font-weight: 800; display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; flex-shrink: 0; cursor: pointer; }

        .expense-summary-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        .expense-stat-box { background: #F8FAFC; padding: 10px 12px; border-radius: 12px; border: 1px solid #E2E8F0; display: flex; align-items: center; gap: 10px; min-width: 0; }
        .e-stat-icon { background: #FEF2F2; width: 34px; height: 34px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .e-stat-icon.neutral { background: #E0F2FE; }
        .expense-stat-box span { display: block; font-size: 0.66rem; color: #64748B; text-transform: uppercase; font-weight: 700; letter-spacing: 0.3px; }
        .expense-stat-box strong { display: block; font-size: 1.12rem; color: #DC2626; font-weight: 800; line-height: 1.2; font-variant-numeric: tabular-nums; }

        .expense-list-card { background: white; padding: 14px; border-radius: 16px; border: 1px solid #EEF2F6; }
        .exp-list-head h4 { font-size: 0.9rem; font-weight: 800; color: #0F172A; margin: 0 0 10px; }
        .expense-items-list { display: flex; flex-direction: column; gap: 8px; }
        .exp-item-row { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 10px 12px; background: #F8FAFC; border: 1px solid #EEF2F6; border-radius: 12px; }
        .exp-item-left { min-width: 0; flex: 1; }
        .exp-item-meta { display: flex; align-items: center; gap: 6px; margin-bottom: 3px; }
        .exp-cat-badge { background: #FFFFFF; border: 1px solid #E2E8F0; color: #334155; padding: 2px 8px; border-radius: 999px; font-size: 0.7rem; font-weight: 700; }
        .exp-date-txt { font-size: 0.7rem; color: #64748B; font-weight: 600; }
        .exp-note-txt { font-size: 0.8rem; color: #1E293B; font-weight: 600; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .exp-item-right { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
        .exp-amt { font-size: 0.95rem; font-weight: 800; color: #DC2626; font-variant-numeric: tabular-nums; white-space: nowrap; }
        .btn-del-exp { background: #FEF2F2; color: #DC2626; border: 1px solid #FECACA; width: 30px; height: 30px; border-radius: 8px; display: flex; align-items: center; justify-content: center; cursor: pointer; }

        .empty-msg { color: #64748B; text-align: center; padding: 24px 12px; font-size: 0.84rem; margin: 0; }

        .exp-modal-bg { position: fixed; top: 0; bottom: 0; left: 0; right: 0; background: rgba(15,23,42,0.55); z-index: 2500; display: flex; align-items: center; justify-content: center; padding: 14px; }
        .exp-modal { background: white; border-radius: 18px; padding: 18px; width: 100%; max-width: 460px; max-height: 90vh; overflow-y: auto; }
        .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; border-bottom: 1px solid #EEF2F6; padding-bottom: 10px; }
        .modal-header h3 { font-size: 1rem; font-weight: 800; margin: 0; color: #0F172A; }
        .modal-header button { background: #F1F5F9; border: none; width: 28px; height: 28px; border-radius: 50%; cursor: pointer; font-weight: 700; }
        .exp-form { display: flex; flex-direction: column; gap: 12px; }
        .form-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        @media (max-width: 460px) { .form-row-2 { grid-template-columns: 1fr; } }
        .form-group label { font-size: 0.76rem; font-weight: 700; color: #334155; display: block; margin-bottom: 4px; }
        .form-group input, .form-group select { width: 100%; box-sizing: border-box; padding: 9px 10px; border-radius: 9px; border: 1.5px solid #E2E8F0; outline: none; font-size: 0.86rem; font-family: inherit; }
        .form-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 6px; }
        .btn-sec { background: #F1F5F9; border: none; padding: 9px 16px; border-radius: 9px; font-weight: 700; font-size: 0.82rem; color: #475569; cursor: pointer; }
        .btn-pri { background: #E8621A; color: white; border: none; padding: 9px 18px; border-radius: 9px; font-weight: 800; font-size: 0.82rem; cursor: pointer; }
        @media (min-width: 768px) { .expense-items-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; } }
      `}</style>
    </div>
  );
};
