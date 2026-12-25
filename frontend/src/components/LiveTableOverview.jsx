import React, { useState } from 'react';
import { Table, Clock, CheckCircle2, DollarSign, Plus, Printer, Eye, ArrowRightLeft, Search, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

export const LiveTableOverview = ({ orders = [], onSelectTable, onPrintBill, onTransferTable }) => {
  const totalTables = 20;
  const [filterMode, setFilterMode] = useState('ALL'); // 'ALL' | 'FREE' | 'OCCUPIED'
  const [searchTable, setSearchTable] = useState('');

  // Build table map
  const tableStatusMap = {};
  for (let i = 1; i <= totalTables; i++) {
    tableStatusMap[i.toString()] = {
      tableNumber: i.toString(),
      status: 'Free',
      order: null
    };
  }

  // Populate active non-billed orders into table map
  orders.forEach(o => {
    if (o.tableNumber && o.status !== 'Billed' && o.status !== 'Cancelled') {
      const cleanNum = String(o.tableNumber || '').replace(/^[T\s\-]+/, '').trim();
      if (cleanNum && tableStatusMap[cleanNum]) {
        tableStatusMap[cleanNum] = {
          tableNumber: cleanNum,
          status: o.status || 'Pending',
          order: o
        };
      }
    }
  });

  const tableList = Object.values(tableStatusMap);
  const activeCount = tableList.filter(t => t.status !== 'Free').length;
  const freeCount = totalTables - activeCount;

  const filteredTables = tableList.filter(t => {
    if (searchTable && !t.tableNumber.includes(searchTable.trim())) return false;
    if (filterMode === 'FREE') return t.status === 'Free';
    if (filterMode === 'OCCUPIED') return t.status !== 'Free';
    return true;
  });

  const handleTransfer = (currentTable) => {
    const target = prompt(`Transfer active order from Table ${currentTable} to another Table (1-${totalTables}):`);
    if (!target) return;
    const cleanTarget = target.replace(/^[T\s\-]+/, '').trim();
    if (!cleanTarget || isNaN(cleanTarget) || Number(cleanTarget) < 1 || Number(cleanTarget) > totalTables) {
      alert(`Invalid table number! Please enter a number between 1 and ${totalTables}.`);
      return;
    }
    if (cleanTarget === String(currentTable)) {
      alert("Source and destination table are the same!");
      return;
    }
    if (tableStatusMap[cleanTarget] && tableStatusMap[cleanTarget].status !== 'Free') {
      const confirmShift = confirm(`Table ${cleanTarget} is currently Occupied. Do you want to merge/transfer order to it?`);
      if (!confirmShift) return;
    }

    if (onTransferTable) {
      onTransferTable(currentTable, cleanTarget);
      alert(`✅ Order transferred successfully from Table ${currentTable} to Table ${cleanTarget}!`);
    }
  };

  return (
    <div className="table-overview-container">
      {/* Compact Header & Controls */}
      <div className="table-overview-header">
        <div className="table-summary-pills">
          <button 
            type="button"
            className={`pill-item ${filterMode === 'ALL' ? 'active' : ''}`}
            onClick={() => setFilterMode('ALL')}
          >
            All ({totalTables})
          </button>
          <button 
            type="button"
            className={`pill-item free ${filterMode === 'FREE' ? 'active' : ''}`}
            onClick={() => setFilterMode('FREE')}
          >
            <span className="dot free"></span>
            Free ({freeCount})
          </button>
          <button 
            type="button"
            className={`pill-item occupied ${filterMode === 'OCCUPIED' ? 'active' : ''}`}
            onClick={() => setFilterMode('OCCUPIED')}
          >
            <span className="dot occupied"></span>
            Busy ({activeCount})
          </button>
        </div>

        <div className="tsb-input-wrapper">
          <Search size={15} color="#94A3B8" />
          <input 
            type="text" 
            placeholder="Search table #..."
            value={searchTable}
            onChange={e => setSearchTable(e.target.value)}
          />
          {searchTable && (
            <button
              type="button"
              className="tsb-clear-btn"
              onClick={() => setSearchTable('')}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Tables Grid */}
      <div className="tables-grid">
        {filteredTables.map(tbl => {
          const isFree = tbl.status === 'Free';
          const ord = tbl.order;

          return (
            <motion.div 
              key={tbl.tableNumber} 
              layout 
              className={`table-card ${isFree ? 'free' : `occupied ${tbl.status.toLowerCase()}`}`}
            >
              <div className="t-card-top">
                <div className="table-badge">
                  Table {tbl.tableNumber}
                </div>
                <span className={`status-pill ${tbl.status.toLowerCase()}`}>
                  {tbl.status}
                </span>
              </div>

              {!isFree && ord ? (
                <div className="t-card-content">
                  <div className="ord-meta-row">
                    <span className="ord-id">#{ord.id}</span>
                    <span className="ord-total">₹{ord.netTotal || ord.total}</span>
                  </div>

                  {ord.customerMobile && (
                    <div className="ord-cust">
                      {ord.customerName ? `${ord.customerName} • ${ord.customerMobile}` : ord.customerMobile}
                    </div>
                  )}

                  <div className="ord-items-preview">
                    {ord.items.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="preview-item">
                        <span>{item.quantity}x {item.name}</span>
                        <span>₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                    {ord.items.length > 3 && (
                      <div className="more-items-tag">+{ord.items.length - 3} more</div>
                    )}
                  </div>

                  <div className="t-card-actions">
                    <button 
                      type="button" 
                      className="btn-table-act add" 
                      onClick={() => onSelectTable(tbl.tableNumber, ord)}
                      title="Add items to table"
                    >
                      <Plus size={13} /> Add
                    </button>
                    <button 
                      type="button" 
                      className="btn-table-act transfer" 
                      onClick={() => handleTransfer(tbl.tableNumber)}
                      title="Transfer table order"
                    >
                      <ArrowRightLeft size={13} /> Move
                    </button>
                    <button 
                      type="button" 
                      className="btn-table-act print" 
                      onClick={() => onPrintBill(ord)}
                      title="Generate bill"
                    >
                      <Printer size={13} /> Bill
                    </button>
                  </div>
                </div>
              ) : (
                <button 
                  type="button" 
                  className="btn-new-table-order" 
                  onClick={() => onSelectTable(tbl.tableNumber, null)}
                >
                  <Plus size={14} /> New Order
                </button>
              )}
            </motion.div>
          );
        })}
      </div>

      <style>{`
        .table-overview-container { display: flex; flex-direction: column; gap: 10px; font-family: inherit; }
        .table-overview-header { background: white; padding: 10px 12px; border-radius: 14px; border: 1px solid #EEF2F6; display: flex; flex-direction: column; gap: 8px; }

        .table-summary-pills { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
        .pill-item { 
          padding: 7px 8px; 
          border-radius: 10px; 
          display: flex; 
          align-items: center; 
          justify-content: center;
          gap: 5px; 
          font-size: 0.75rem; 
          font-weight: 700; 
          background: #F8FAFC; 
          border: 1.5px solid #E2E8F0; 
          color: #334155; 
          cursor: pointer; 
          white-space: nowrap;
        }
        .pill-item.active { border-color: #0F172A; color: #FFFFFF; background: #0F172A; }
        .pill-item.free { background: #F0FDF4; color: #166534; border-color: #BBF7D0; }
        .pill-item.free.active { background: #16A34A; color: #FFFFFF; border-color: #16A34A; }
        .pill-item.occupied { background: #FFFBEB; color: #B45309; border-color: #FDE68A; }
        .pill-item.occupied.active { background: #EA580C; color: #FFFFFF; border-color: #EA580C; }
        .dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
        .dot.free { background: #22C55E; }
        .dot.occupied { background: #F59E0B; }
        .pill-item.active .dot { background: #FFFFFF; }

        .tsb-input-wrapper { display: flex; align-items: center; gap: 8px; background: #F8FAFC; border: 1.5px solid #E2E8F0; border-radius: 10px; padding: 7px 11px; }
        .tsb-input-wrapper input { border: none; background: transparent; outline: none; font-size: 0.82rem; width: 100%; font-weight: 600; color: #0F172A; }
        .tsb-clear-btn { background: #E2E8F0; border: none; width: 18px; height: 18px; border-radius: 50%; font-size: 0.8rem; font-weight: 700; color: #475569; cursor: pointer; display: flex; align-items: center; justify-content: center; line-height: 1; }

        .tables-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
        @media (min-width: 768px) {
          .tables-grid { grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; }
        }
        .table-card { background: white; border-radius: 14px; padding: 12px; border: 1.5px solid #E2E8F0; box-shadow: 0 2px 6px rgba(0,0,0,0.02); display: flex; flex-direction: column; justify-content: space-between; gap: 10px; }
        .table-card.occupied { grid-column: 1 / -1; }
        @media (min-width: 768px) { .table-card.occupied { grid-column: auto; } }
        .table-card.pending { border-color: #EAB308; background: #FEFCE8; }
        .table-card.confirmed { border-color: #3B82F6; background: #EFF6FF; }
        .table-card.ready { border-color: #22C55E; background: #F0FDF4; }

        .t-card-top { display: flex; justify-content: space-between; align-items: center; gap: 6px; }
        .table-badge { font-weight: 800; font-size: 0.92rem; color: #0F172A; white-space: nowrap; }
        .status-pill { font-size: 0.65rem; font-weight: 800; padding: 2px 7px; border-radius: 999px; text-transform: uppercase; white-space: nowrap; }
        .status-pill.free { background: #F1F5F9; color: #64748B; }
        .status-pill.pending { background: #FEF08A; color: #854D0E; }
        .status-pill.confirmed { background: #BFDBFE; color: #1E40AF; }
        .status-pill.ready { background: #BBF7D0; color: #166534; }

        .t-card-content { display: flex; flex-direction: column; gap: 7px; }
        .ord-meta-row { display: flex; justify-content: space-between; align-items: center; }
        .ord-id { font-size: 0.72rem; font-weight: 700; color: #475569; background: rgba(0,0,0,0.05); padding: 2px 6px; border-radius: 5px; }
        .ord-total { font-size: 1rem; font-weight: 800; color: #0F172A; font-variant-numeric: tabular-nums; }
        .ord-cust { font-size: 0.74rem; color: #475569; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

        .ord-items-preview { background: rgba(255,255,255,0.75); padding: 7px 9px; border-radius: 8px; font-size: 0.75rem; display: flex; flex-direction: column; gap: 3px; }
        .preview-item { display: flex; justify-content: space-between; color: #334155; }
        .more-items-tag { font-size: 0.66rem; color: #64748B; font-weight: 700; text-align: right; }

        .t-card-actions { display: flex; gap: 6px; margin-top: 2px; }
        .btn-table-act { flex: 1; padding: 8px 6px; border: none; border-radius: 8px; font-weight: 700; font-size: 0.74rem; display: flex; align-items: center; justify-content: center; gap: 4px; cursor: pointer; white-space: nowrap; }
        .btn-table-act.add { background: #EA580C; color: white; }
        .btn-table-act.transfer { background: #0284C7; color: white; }
        .btn-table-act.print { background: #0F172A; color: white; }

        .btn-new-table-order { width: 100%; background: #F8FAFC; border: 1px dashed #CBD5E1; color: #334155; padding: 8px 10px; border-radius: 9px; font-weight: 700; font-size: 0.78rem; display: flex; align-items: center; justify-content: center; gap: 5px; cursor: pointer; }
        .btn-new-table-order:hover { border-color: #EA580C; color: #EA580C; background: #FFF7ED; }
      `}</style>
    </div>
  );
};
