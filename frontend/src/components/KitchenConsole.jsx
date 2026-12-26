import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  ChefHat,
  Flame,
  CheckCircle2,
  Clock,
  LogOut,
  Volume2,
  VolumeX,
  RotateCcw,
  UtensilsCrossed,
  Bike,
  Box,
  Check
} from 'lucide-react';

/**
 * Kitchen Display System (KDS / KOT) portal for preparing and dispatching active orders.
 */
export const KitchenConsole = ({
  orders = [],
  settings = {},
  onUpdateOrderStatus,
  onLogout
}) => {
  const [stageFilter, setStageFilter] = useState('ALL'); // 'ALL' | 'NEW' | 'PREPARING' | 'READY'
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [checkedItems, setCheckedItems] = useState({}); // { [orderId_idx]: boolean }
  const [nowTick, setNowTick] = useState(Date.now());
  const prevNewCountRef = useRef(null);

  // Refresh elapsed timer badges every 30s
  useEffect(() => {
    const timer = setInterval(() => setNowTick(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);

  const isClosedOrder = (o) => {
    if (!o) return true;
    const s = String(o.status || '').toLowerCase().trim();
    const ts = String(o.takeawayStatus || '').toLowerCase().trim();
    if (s === 'billed' || s === 'paid' || s === 'closed' || s === 'completed' || s === 'settled' || s === 'cancelled') {
      return true;
    }
    if (o.isBilled || o.isClosed || o.billedAt) return true;
    if (ts === 'billed' || ts === 'completed') return true;
    return false;
  };

  const normalizeStage = (o) => {
    const s = String(o.status || '').toLowerCase().trim();
    const ds = String(o.deliveryStatus || '').toLowerCase().trim();
    const ts = String(o.takeawayStatus || '').toLowerCase().trim();
    if (s === 'ready' || ts === 'ready' || ds === 'dispatched' || ds === 'outfordelivery' || ds === 'delivered') {
      return 'READY';
    }
    if (s === 'preparing' || s === 'kitchen' || ts === 'kitchen' || ds === 'kitchen') {
      return 'PREPARING';
    }
    return 'NEW';
  };

  const activeKitchenOrders = useMemo(() => {
    return orders
      .filter(o => !isClosedOrder(o))
      .sort((a, b) => new Date(a.timestamp || a.created_at || 0) - new Date(b.timestamp || b.created_at || 0));
  }, [orders]);

  const counts = useMemo(() => {
    let newCount = 0;
    let prepCount = 0;
    let readyCount = 0;
    activeKitchenOrders.forEach(o => {
      const st = normalizeStage(o);
      if (st === 'NEW') newCount += 1;
      else if (st === 'PREPARING') prepCount += 1;
      else if (st === 'READY') readyCount += 1;
    });
    return {
      all: activeKitchenOrders.length,
      newCount,
      prepCount,
      readyCount
    };
  }, [activeKitchenOrders]);

  // Subtle Web Audio chime when new incoming orders arrive
  useEffect(() => {
    if (prevNewCountRef.current !== null && counts.newCount > prevNewCountRef.current && soundEnabled) {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(660, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.14);
          gain.gain.setValueAtTime(0.08, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.26);
        }
      } catch (e) {}
    }
    prevNewCountRef.current = counts.newCount;
  }, [counts.newCount, soundEnabled]);

  const visibleOrders = useMemo(() => {
    if (stageFilter === 'ALL') return activeKitchenOrders;
    return activeKitchenOrders.filter(o => normalizeStage(o) === stageFilter);
  }, [activeKitchenOrders, stageFilter]);

  const getElapsedLabel = (ts) => {
    const start = new Date(ts || nowTick).getTime();
    const mins = Math.max(0, Math.floor((nowTick - start) / 60000));
    if (mins < 1) return { label: 'Just now', urgent: false };
    if (mins < 60) return { label: `${mins}m ago`, urgent: mins >= 15 };
    const hrs = Math.floor(mins / 60);
    return { label: `${hrs}h ${mins % 60}m`, urgent: true };
  };

  const toggleItemChecked = (orderId, idx) => {
    const key = `${orderId}_${idx}`;
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const renderOrderTarget = (ord) => {
    if (ord.orderType === 'Delivery' || ord.tableNumber === 'Delivery') {
      return {
        icon: <Bike size={14} />,
        label: `Delivery • #${ord.id}`
      };
    }
    if (ord.orderType === 'Takeaway' || ord.tokenNumber) {
      return {
        icon: <Box size={14} />,
        label: `Parcel • Token #${ord.tokenNumber || ord.id}`
      };
    }
    const cleanTbl = String(ord.tableNumber || '').replace(/^[T\s\-]+/, '').trim();
    return {
      icon: <UtensilsCrossed size={14} />,
      label: `Table ${cleanTbl || '1'}`
    };
  };

  return (
    <div className="kitchen-portal-shell">
      {/* Top Dark Header */}
      <header className="kds-top-bar">
        <div className="kds-brand">
          <div className="kds-logo-circle">
            <ChefHat size={18} color="#EA580C" />
          </div>
          <div className="kds-brand-copy">
            <strong>{settings.name || 'ABC Restaurant'}</strong>
            <span>Kitchen Display</span>
          </div>
        </div>

        <div className="kds-top-actions">
          <button
            type="button"
            className={`kds-icon-btn ${soundEnabled ? 'sound-on' : ''}`}
            onClick={() => setSoundEnabled(s => !s)}
            title={soundEnabled ? 'Mute New Order Alert' : 'Enable New Order Alert'}
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          <button
            type="button"
            className="kds-logout-btn"
            onClick={onLogout}
            title="Logout Kitchen"
          >
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="kds-filter-bar">
        {[
          { key: 'ALL', label: `All (${counts.all})` },
          { key: 'NEW', label: `New (${counts.newCount})` },
          { key: 'PREPARING', label: `Cooking (${counts.prepCount})` },
          { key: 'READY', label: `Ready (${counts.readyCount})` }
        ].map(tab => (
          <button
            key={tab.key}
            type="button"
            className={`kds-filter-pill ${stageFilter === tab.key ? 'active' : ''}`}
            onClick={() => setStageFilter(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* KOT Tickets Grid */}
      <main className="kds-tickets-area">
        {visibleOrders.length === 0 ? (
          <div className="kds-empty-state">
            <CheckCircle2 size={42} color="#16A34A" />
            <h3>Kitchen Clear</h3>
            <p>
              {stageFilter === 'ALL'
                ? 'No active kitchen orders right now. New table, parcel & delivery KOTs appear automatically.'
                : `No orders in "${stageFilter.toLowerCase()}" stage.`}
            </p>
          </div>
        ) : (
          <div className="kds-grid">
            {visibleOrders.map(ord => {
              const stage = normalizeStage(ord);
              const target = renderOrderTarget(ord);
              const elapsed = getElapsedLabel(ord.timestamp || ord.created_at);
              const noteText = [ord.notes, ord.deliveryInstructions].filter(Boolean).join(' • ');

              return (
                <article key={ord.id} className={`kds-ticket-card stage-${stage.toLowerCase()}`}>
                  <div className="ktc-head">
                    <div className="ktc-target">
                      {target.icon}
                      <strong>{target.label}</strong>
                    </div>
                    <span className={`ktc-stage-pill ${stage.toLowerCase()}`}>
                      {stage === 'NEW' ? 'New KOT' : stage === 'PREPARING' ? 'Cooking' : 'Ready'}
                    </span>
                  </div>

                  <div className="ktc-meta-row">
                    <span className="ktc-id">#{ord.id}</span>
                    <span className={`ktc-timer ${elapsed.urgent ? 'urgent' : ''}`}>
                      <Clock size={12} /> {elapsed.label}
                    </span>
                  </div>

                  <div className="ktc-items-list">
                    {(ord.items || []).map((item, idx) => {
                      const isDone = !!checkedItems[`${ord.id}_${idx}`];
                      return (
                        <button
                          key={idx}
                          type="button"
                          className={`ktc-item-row ${isDone ? 'checked' : ''}`}
                          onClick={() => toggleItemChecked(ord.id, idx)}
                        >
                          <span className={`ktc-check ${isDone ? 'checked' : ''}`}>
                            {isDone && <Check size={11} strokeWidth={3} color="#FFFFFF" />}
                          </span>
                          <span className="ktc-qty">{item.quantity}×</span>
                          <span className="ktc-name">{item.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  {noteText && (
                    <div className="ktc-notes-box">
                      Note: {noteText}
                    </div>
                  )}

                  <div className="ktc-actions">
                    {stage === 'NEW' && (
                      <button
                        type="button"
                        className="ktc-btn start"
                        onClick={() => onUpdateOrderStatus && onUpdateOrderStatus(ord.id, 'Preparing')}
                      >
                        <Flame size={15} /> Start Cooking
                      </button>
                    )}

                    {stage === 'PREPARING' && (
                      <button
                        type="button"
                        className="ktc-btn ready"
                        onClick={() => onUpdateOrderStatus && onUpdateOrderStatus(ord.id, 'Ready')}
                      >
                        <CheckCircle2 size={15} /> Mark Ready
                      </button>
                    )}

                    {stage === 'READY' && (
                      <div className="ktc-ready-footer">
                        <span className="ktc-ready-label">✓ Ready for Pickup / Serve</span>
                        <button
                          type="button"
                          className="ktc-btn-undo"
                          onClick={() => onUpdateOrderStatus && onUpdateOrderStatus(ord.id, 'Preparing')}
                          title="Move back to Cooking"
                        >
                          <RotateCcw size={13} /> Prep
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      <style>{`
        .kitchen-portal-shell {
          min-height: 100vh;
          min-height: 100dvh;
          background: #F8FAFC;
          font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          color: #0F172A;
          display: flex;
          flex-direction: column;
        }
        .kds-top-bar {
          position: sticky;
          top: 0;
          z-index: 100;
          background: #0F172A;
          color: #FFFFFF;
          padding: 10px 14px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          box-shadow: 0 2px 10px rgba(15, 23, 42, 0.15);
        }
        .kds-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
        }
        .kds-logo-circle {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: rgba(234, 88, 12, 0.16);
          border: 1px solid rgba(234, 88, 12, 0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .kds-brand-copy {
          min-width: 0;
        }
        .kds-brand-copy strong {
          display: block;
          font-size: 0.92rem;
          font-weight: 800;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .kds-brand-copy span {
          display: block;
          font-size: 0.68rem;
          font-weight: 700;
          color: #FDBA74;
        }
        .kds-top-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }
        .kds-icon-btn {
          width: 34px;
          height: 34px;
          border-radius: 9px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(255, 255, 255, 0.08);
          color: #CBD5E1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }
        .kds-icon-btn.sound-on {
          color: #34D399;
          border-color: rgba(52, 211, 153, 0.35);
        }
        .kds-logout-btn {
          background: rgba(239, 68, 68, 0.18);
          color: #FCA5A5;
          border: 1px solid rgba(239, 68, 68, 0.35);
          padding: 7px 11px;
          border-radius: 9px;
          font-size: 0.76rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          cursor: pointer;
        }
        .kds-filter-bar {
          background: #FFFFFF;
          border-bottom: 1px solid #E2E8F0;
          padding: 10px 12px;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 6px;
        }
        .kds-filter-pill {
          background: #F8FAFC;
          border: 1.5px solid #E2E8F0;
          color: #475569;
          padding: 7px 6px;
          border-radius: 10px;
          font-size: 0.74rem;
          font-weight: 800;
          cursor: pointer;
          white-space: nowrap;
        }
        .kds-filter-pill.active {
          background: #EA580C;
          color: #FFFFFF;
          border-color: #EA580C;
        }
        .kds-tickets-area {
          padding: 12px;
          flex: 1;
        }
        .kds-empty-state {
          background: #FFFFFF;
          border: 1.5px dashed #CBD5E1;
          border-radius: 18px;
          padding: 40px 20px;
          text-align: center;
          max-width: 460px;
          margin: 20px auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        .kds-empty-state h3 {
          font-family: inherit;
          font-size: 1.05rem;
          font-weight: 800;
          margin: 0;
        }
        .kds-empty-state p {
          font-size: 0.8rem;
          color: #64748B;
          margin: 0;
          line-height: 1.45;
        }
        .kds-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
          gap: 12px;
        }
        .kds-ticket-card {
          background: #FFFFFF;
          border-radius: 16px;
          padding: 14px;
          border: 1px solid #E2E8F0;
          border-left: 5px solid #EA580C;
          box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .kds-ticket-card.stage-preparing {
          border-left-color: #D97706;
        }
        .kds-ticket-card.stage-ready {
          border-left-color: #16A34A;
          background: #F0FDF4;
        }
        .ktc-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
        }
        .ktc-target {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #0F172A;
          min-width: 0;
        }
        .ktc-target strong {
          font-size: 0.96rem;
          font-weight: 800;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .ktc-stage-pill {
          font-size: 0.68rem;
          font-weight: 800;
          padding: 3px 9px;
          border-radius: 999px;
          text-transform: uppercase;
          flex-shrink: 0;
        }
        .ktc-stage-pill.new {
          background: #FFF7ED;
          color: #C2410C;
        }
        .ktc-stage-pill.preparing {
          background: #FEF3C7;
          color: #B45309;
        }
        .ktc-stage-pill.ready {
          background: #DCFCE7;
          color: #15803D;
        }
        .ktc-meta-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.74rem;
          color: #64748B;
          font-weight: 700;
        }
        .ktc-timer {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-variant-numeric: tabular-nums;
        }
        .ktc-timer.urgent {
          color: #DC2626;
        }
        .ktc-items-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
          background: #F8FAFC;
          border: 1px solid #EEF2F6;
          border-radius: 11px;
          padding: 9px;
        }
        .ktc-item-row {
          background: transparent;
          border: none;
          padding: 3px 2px;
          display: flex;
          align-items: center;
          gap: 8px;
          text-align: left;
          cursor: pointer;
          font-family: inherit;
        }
        .ktc-item-row.checked .ktc-name {
          text-decoration: line-through;
          color: #94A3B8;
        }
        .ktc-check {
          width: 18px;
          height: 18px;
          border-radius: 5px;
          border: 1.5px solid #CBD5E1;
          background: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .ktc-check.checked {
          background: #16A34A;
          border-color: #16A34A;
        }
        .ktc-qty {
          font-size: 0.86rem;
          font-weight: 800;
          color: #EA580C;
          min-width: 24px;
          font-variant-numeric: tabular-nums;
        }
        .ktc-name {
          font-size: 0.86rem;
          font-weight: 700;
          color: #0F172A;
        }
        .ktc-notes-box {
          background: #FFFBEB;
          border: 1px solid #FDE68A;
          color: #92400E;
          border-radius: 9px;
          padding: 7px 10px;
          font-size: 0.76rem;
          font-weight: 700;
        }
        .ktc-actions {
          margin-top: auto;
        }
        .ktc-btn {
          width: 100%;
          border: none;
          border-radius: 11px;
          padding: 11px 14px;
          font-size: 0.86rem;
          font-weight: 800;
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          cursor: pointer;
        }
        .ktc-btn.start {
          background: #EA580C;
        }
        .ktc-btn.ready {
          background: #16A34A;
        }
        .ktc-ready-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          padding-top: 2px;
        }
        .ktc-ready-label {
          font-size: 0.78rem;
          font-weight: 800;
          color: #15803D;
        }
        .ktc-btn-undo {
          background: #FFFFFF;
          border: 1px solid #CBD5E1;
          color: #475569;
          padding: 6px 10px;
          border-radius: 8px;
          font-size: 0.74rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          cursor: pointer;
        }

        /* Desktop & Tablet ("System") Layout — Preserves <768px Mobile UI */
        @media (min-width: 768px) {
          .kds-top-bar {
            padding: 12px 28px;
          }
          .kds-filter-bar {
            display: flex;
            justify-content: flex-start;
            gap: 10px;
            padding: 12px 28px;
          }
          .kds-filter-pill {
            padding: 8px 18px;
            font-size: 0.82rem;
          }
          .kds-tickets-area {
            padding: 20px 28px;
            max-width: 1520px;
            width: 100%;
            margin: 0 auto;
          }
          .kds-grid {
            grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
            gap: 16px;
          }
        }
      `}</style>
    </div>
  );
};
