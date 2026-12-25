import React from 'react';
import { Bell, FileText, CheckCircle2, Clock, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CustomerAssistance = ({ requests = [], onResolveRequest, onClearAll }) => {
  const pendingRequests = requests.filter(r => r.status !== 'Resolved');
  const resolvedRequests = requests.filter(r => r.status === 'Resolved');

  return (
    <div className="assistance-container">
      {/* Header */}
      <div className="assistance-header">
        <div className="ast-title-row">
          <h3>Table Calls</h3>
          <span className="ast-count-pill">{pendingRequests.length}</span>
        </div>
        {resolvedRequests.length > 0 && (
          <button className="btn-clear-all" onClick={onClearAll}>
            <Trash2 size={14} /> Clear Done
          </button>
        )}
      </div>

      {/* 2-Col Stats */}
      <div className="ast-stats-grid">
        <div className="ast-stat yellow">
          <Bell size={18} />
          <div>
            <span>Pending</span>
            <strong>{pendingRequests.length}</strong>
          </div>
        </div>

        <div className="ast-stat green">
          <CheckCircle2 size={18} />
          <div>
            <span>Attended</span>
            <strong>{resolvedRequests.length}</strong>
          </div>
        </div>
      </div>

      {/* Pending Calls List */}
      <div className="ast-section">
        <h4>Active Requests ({pendingRequests.length})</h4>
        {pendingRequests.length === 0 ? (
          <div className="empty-ast-box">
            <Bell size={32} color="#CBD5E1" />
            <p>No active table calls or bill requests.</p>
          </div>
        ) : (
          <div className="ast-cards-grid">
            {pendingRequests.map(req => (
              <motion.div key={req.id} layout className={`ast-card ${req.type.toLowerCase()}`}>
                <div className="ast-card-top">
                  <span className="tbl-pill">TABLE {req.tableNumber}</span>
                  <span className="time-lbl"><Clock size={12} /> {new Date(req.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>

                <div className="ast-msg">
                  {req.type === 'CALL_WAITER' ? (
                    <><Bell size={18} color="#D97706" /> <strong>Call Waiter</strong></>
                  ) : (
                    <><FileText size={18} color="#2563EB" /> <strong>Bill Requested</strong></>
                  )}
                </div>

                <button className="btn-resolve" onClick={() => onResolveRequest(req.id)}>
                  <CheckCircle2 size={15} /> Mark Done
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Resolved History */}
      {resolvedRequests.length > 0 && (
        <div className="ast-section resolved-sec">
          <h4>Attended ({resolvedRequests.length})</h4>
          <div className="resolved-list">
            {resolvedRequests.map(req => (
              <div key={req.id} className="resolved-item">
                <span>Table {req.tableNumber} • {req.type === 'CALL_WAITER' ? 'Waiter' : 'Bill'}</span>
                <span className="r-time">{new Date(req.resolvedAt || req.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        .assistance-container { display: flex; flex-direction: column; gap: 10px; font-family: inherit; }
        .assistance-container h3, .assistance-container h4 { font-family: inherit; }
        .assistance-header { background: white; padding: 12px 14px; border-radius: 14px; border: 1px solid #EEF2F6; display: flex; justify-content: space-between; align-items: center; gap: 10px; }
        .ast-title-row { display: flex; align-items: center; gap: 8px; }
        .ast-title-row h3 { font-size: 1rem; font-weight: 800; color: #0F172A; margin: 0; }
        .ast-count-pill { background: #FEF3C7; color: #92400E; padding: 2px 8px; border-radius: 999px; font-size: 0.72rem; font-weight: 800; }

        .btn-clear-all { background: #FEF2F2; color: #DC2626; border: 1px solid #FECACA; padding: 6px 10px; border-radius: 9px; font-weight: 700; font-size: 0.75rem; display: flex; align-items: center; gap: 5px; cursor: pointer; white-space: nowrap; }

        .ast-stats-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        .ast-stat { background: white; border: 1px solid #EEF2F6; border-radius: 12px; padding: 10px 12px; display: flex; align-items: center; gap: 10px; min-width: 0; }
        .ast-stat.yellow { background: #FEFCE8; border-color: #FEF08A; color: #854D0E; }
        .ast-stat.green { background: #F0FDF4; border-color: #DCFCE7; color: #166534; }
        .ast-stat span { display: block; font-size: 0.68rem; text-transform: uppercase; font-weight: 700; opacity: 0.85; }
        .ast-stat strong { display: block; font-size: 1.15rem; font-weight: 800; line-height: 1.15; font-variant-numeric: tabular-nums; }

        .ast-section { background: white; padding: 14px; border-radius: 14px; border: 1px solid #EEF2F6; }
        .ast-section h4 { font-size: 0.88rem; font-weight: 800; color: #0F172A; margin: 0 0 10px; }

        .empty-ast-box { text-align: center; color: #64748B; padding: 24px 12px; display: flex; flex-direction: column; align-items: center; gap: 8px; font-size: 0.82rem; }
        .empty-ast-box p { margin: 0; }

        .ast-cards-grid { display: grid; grid-template-columns: 1fr; gap: 10px; }
        @media (min-width: 640px) { .ast-cards-grid { grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); } }
        .ast-card { background: #FFF; border: 1.5px solid #E2E8F0; border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 9px; }
        .ast-card.call_waiter { border-color: #EAB308; background: #FEFCE8; }
        .ast-card.request_bill { border-color: #3B82F6; background: #EFF6FF; }

        .ast-card-top { display: flex; justify-content: space-between; align-items: center; }
        .tbl-pill { background: #0F172A; color: white; font-weight: 800; font-size: 0.74rem; padding: 3px 9px; border-radius: 6px; }
        .time-lbl { font-size: 0.7rem; color: #64748B; font-weight: 600; display: flex; align-items: center; gap: 4px; }

        .ast-msg { display: flex; align-items: center; gap: 8px; font-size: 0.9rem; color: #0F172A; }
        .btn-resolve { background: #16A34A; color: white; border: none; padding: 9px; border-radius: 9px; font-weight: 800; font-size: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 5px; cursor: pointer; }

        .resolved-sec { opacity: 0.85; }
        .resolved-list { display: flex; flex-direction: column; gap: 6px; }
        .resolved-item { display: flex; justify-content: space-between; background: #F8FAFC; padding: 8px 10px; border-radius: 8px; font-size: 0.78rem; color: #475569; font-weight: 600; }
        .r-time { font-size: 0.72rem; color: #94A3B8; }
      `}</style>
    </div>
  );
};
