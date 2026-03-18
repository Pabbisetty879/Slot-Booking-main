import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #080d1a;
    --surface: #0e1628;
    --surface2: #131d35;
    --border: #1e2d50;
    --amber: #f5a623;
    --amber-dim: #c47e0e;
    --amber-glow: rgba(245, 166, 35, 0.15);
    --green: #22d3a0;
    --green-dim: rgba(34, 211, 160, 0.12);
    --red: #f04f5f;
    --red-dim: rgba(240, 79, 95, 0.12);
    --blue: #4f8ef0;
    --blue-dim: rgba(79, 142, 240, 0.15);
    --text: #e8edf8;
    --muted: #5a6a8a;
    --font-head: 'Syne', sans-serif;
    --font-mono: 'DM Mono', monospace;
  }

  .wrap {
    min-height: 100vh;
    background: var(--bg);
    background-image:
      radial-gradient(ellipse 60% 40% at 50% -10%, rgba(245,166,35,0.08) 0%, transparent 70%),
      repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(30,45,80,0.3) 39px, rgba(30,45,80,0.3) 40px),
      repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(30,45,80,0.3) 39px, rgba(30,45,80,0.3) 40px);
    font-family: var(--font-head);
    color: var(--text);
    padding: 32px 16px 48px;
  }

  .inner { max-width: 420px; margin: 0 auto; }

  /* ─── Header ─── */
  .header {
    margin-bottom: 28px;
  }
  .tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--amber);
    background: var(--amber-glow);
    border: 1px solid rgba(245,166,35,0.25);
    border-radius: 4px;
    padding: 4px 10px;
    margin-bottom: 12px;
  }
  .tag-dot {
    width: 5px; height: 5px;
    border-radius: 50%;
    background: var(--amber);
    animation: pulse 2s ease-in-out infinite;
  }
  @keyframes pulse {
    0%,100% { opacity: 1; }
    50% { opacity: 0.3; }
  }
  .route {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 6px;
  }
  .city {
    font-size: 26px;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: var(--text);
  }
  .route-arrow {
    color: var(--amber);
    font-size: 18px;
    font-weight: 300;
  }
  .meta {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--muted);
    letter-spacing: 0.04em;
  }
  .meta span { color: var(--amber); }

  /* ─── Legend ─── */
  .legend {
    display: flex;
    gap: 16px;
    margin-bottom: 24px;
    padding: 12px 16px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
  }
  .legend-item {
    display: flex;
    align-items: center;
    gap: 7px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--muted);
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
  .dot {
    width: 10px; height: 10px;
    border-radius: 3px;
    flex-shrink: 0;
  }
  .dot-avail { background: var(--green); }
  .dot-booked { background: var(--red); }
  .dot-selected { background: var(--blue); }

  /* ─── Bus Shell ─── */
  .bus-shell {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    overflow: hidden;
    margin-bottom: 20px;
    position: relative;
  }
  .bus-shell::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--amber), transparent);
  }

  .bus-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid var(--border);
  }
  .bus-title {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.1em;
  }
  .driver-chip {
    display: flex;
    align-items: center;
    gap: 6px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 6px 12px;
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--muted);
    letter-spacing: 0.06em;
  }

  .seats-area { padding: 20px; }

  /* ─── Row ─── */
  .seat-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
  }
  .row-num {
    font-family: var(--font-mono);
    font-size: 9px;
    color: rgba(90,106,138,0.4);
    width: 14px;
    text-align: right;
    flex-shrink: 0;
  }
  .seat-group { display: flex; gap: 8px; }
  .aisle {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .aisle-line {
    height: 1px;
    width: 100%;
    background: linear-gradient(90deg, transparent, var(--border), transparent);
  }

  /* ─── Seat Button ─── */
  .seat-btn {
    width: 56px;
    height: 56px;
    border-radius: 10px;
    border: none;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    cursor: pointer;
    transition: transform 0.12s ease, box-shadow 0.12s ease, background 0.12s ease;
    position: relative;
    outline: none;
    letter-spacing: 0.04em;
  }
  .seat-btn::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 10px;
    pointer-events: none;
  }

  /* top "headrest" bar */
  .seat-btn::before {
    content: '';
    position: absolute;
    top: 6px; left: 8px; right: 8px;
    height: 3px;
    border-radius: 2px;
    opacity: 0.5;
  }

  .seat-avail {
    background: var(--green-dim);
    border: 1.5px solid rgba(34,211,160,0.35);
    color: var(--green);
  }
  .seat-avail::before { background: var(--green); }
  .seat-avail:hover {
    background: rgba(34,211,160,0.2);
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(34,211,160,0.2);
  }
  .seat-avail:active { transform: translateY(0); }

  .seat-booked {
    background: var(--red-dim);
    border: 1.5px solid rgba(240,79,95,0.2);
    color: rgba(240,79,95,0.4);
    cursor: not-allowed;
  }
  .seat-booked::before { background: rgba(240,79,95,0.3); }

  .seat-selected {
    background: var(--blue-dim);
    border: 1.5px solid rgba(79,142,240,0.6);
    color: var(--blue);
    box-shadow: 0 0 20px rgba(79,142,240,0.25), inset 0 0 12px rgba(79,142,240,0.1);
    transform: translateY(-2px);
  }
  .seat-selected::before { background: var(--blue); opacity: 0.8; }

  /* ─── Info Bar ─── */
  .info-bar {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 14px 18px;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 52px;
  }
  .info-label {
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 2px;
  }
  .info-value {
    font-size: 15px;
    font-weight: 700;
    color: var(--text);
  }
  .info-value.empty { color: var(--muted); font-weight: 400; font-size: 13px; }
  .price-badge {
    font-family: var(--font-mono);
    font-size: 13px;
    font-weight: 500;
    color: var(--amber);
    background: var(--amber-glow);
    border: 1px solid rgba(245,166,35,0.2);
    border-radius: 8px;
    padding: 6px 12px;
  }

  /* ─── Book Button ─── */
  .book-btn {
    width: 100%;
    padding: 16px;
    border-radius: 14px;
    border: none;
    font-family: var(--font-head);
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.02em;
    cursor: pointer;
    transition: all 0.2s ease;
    position: relative;
    overflow: hidden;
  }
  .book-btn.active {
    background: linear-gradient(135deg, var(--amber) 0%, var(--amber-dim) 100%);
    color: #080d1a;
    box-shadow: 0 8px 32px rgba(245,166,35,0.35);
  }
  .book-btn.active:hover {
    box-shadow: 0 12px 40px rgba(245,166,35,0.5);
    transform: translateY(-1px);
  }
  .book-btn.active:active { transform: translateY(0); }
  .book-btn.inactive {
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--muted);
    cursor: not-allowed;
  }

  /* ─── Loading ─── */
  .loading-screen {
    min-height: 100vh;
    background: var(--bg);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .loading-inner { text-align: center; }
  .spinner {
    width: 36px; height: 36px;
    border: 2px solid var(--border);
    border-top-color: var(--amber);
    border-radius: 50%;
    margin: 0 auto 12px;
    animation: spin 0.8s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .loading-text {
    font-family: var(--font-mono);
    font-size: 11px;
    color: var(--muted);
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
`

export default function SeatSelection() {
  const [seats, setSeats] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetch('https://slot-booking-main.onrender.com/api/seats')
      .then(res => res.json())
      .then(data => { setSeats(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const handleBook = () => {
    if (!selected) return
    navigate('/book', { state: { seat: selected } })
  }

  const handleSelect = (seat) => {
    if (seat.booked) return
    setSelected(prev => prev?.id === seat.id ? null : seat)
  }

  const rows = []
  for (let i = 0; i < seats.length; i += 4) rows.push(seats.slice(i, i + 4))

  if (loading) return (
    <>
      <style>{styles}</style>
      <div className="loading-screen">
        <div className="loading-inner">
          <div className="spinner" />
          <p className="loading-text">Loading seats…</p>
        </div>
      </div>
    </>
  )

  return (
    <>
      <style>{styles}</style>
      <div className="wrap">
        <div className="inner">

          {/* Header */}
          <div className="header">
            <div className="tag">
              <span className="tag-dot" />
              NueGo Smart Bus
            </div>
            <div className="route">
              <span className="city">Hyderabad</span>
              <span className="route-arrow">→</span>
              <span className="city">Vizag</span>
            </div>
            <p className="meta">
              Mar 20, 2026 &nbsp;·&nbsp; <span>22:00</span> departure
            </p>
          </div>

          {/* Legend */}
          <div className="legend">
            <div className="legend-item">
              <div className="dot dot-avail" /> Available
            </div>
            <div className="legend-item">
              <div className="dot dot-booked" /> Booked
            </div>
            <div className="legend-item">
              <div className="dot dot-selected" /> Selected
            </div>
          </div>

          {/* Bus Layout */}
          <div className="bus-shell">
            <div className="bus-header">
              <span className="bus-title">Seat Map</span>
              <div className="driver-chip">🧑‍✈️ &nbsp;Driver</div>
            </div>

            <div className="seats-area">
              {rows.map((row, i) => (
                <div key={i} className="seat-row">
                  <span className="row-num">{i + 1}</span>
                  <div className="seat-group">
                    {row.slice(0, 2).map(s => (
                      <SeatButton key={s.id} seat={s} selected={selected?.id === s.id} onSelect={handleSelect} />
                    ))}
                  </div>
                  <div className="aisle"><div className="aisle-line" /></div>
                  <div className="seat-group">
                    {row.slice(2, 4).map(s => (
                      <SeatButton key={s.id} seat={s} selected={selected?.id === s.id} onSelect={handleSelect} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Info Bar */}
          <div className="info-bar">
            <div>
              <div className="info-label">Selected Seat</div>
              {selected
                ? <div className="info-value">{selected.label}</div>
                : <div className="info-value empty">Tap a seat to select</div>
              }
            </div>
            {selected && <div className="price-badge">₹ 850</div>}
          </div>

          {/* Book Button */}
          <button
            disabled={!selected}
            onClick={handleBook}
            className={`book-btn ${selected ? 'active' : 'inactive'}`}
          >
            {selected ? `Confirm Seat ${selected.label}` : 'Select a Seat to Continue'}
          </button>

        </div>
      </div>
    </>
  )
}

function SeatButton({ seat, selected, onSelect }) {
  const cls = seat.booked ? 'seat-btn seat-booked'
    : selected ? 'seat-btn seat-selected'
    : 'seat-btn seat-avail'

  return (
    <button className={cls} onClick={() => onSelect(seat)} disabled={seat.booked}>
      {seat.label}
    </button>
  )
}