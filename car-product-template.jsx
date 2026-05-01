import { useState } from "react";

// ─── TEMPLATE DATA ────────────────────────────────────────────────────────────
// Replace placeholder values with your own car details
const carData = {
  tagline: "Venom F5 6.6L V8 | 1817 hp | 2021",
  colors: ["#D4B800", "#2a2a2a", "#888888", "#c0392b"],
  colorNames: ["Solar Yellow", "Stealth Black", "Titanium", "Crimson"],
  specs: [
    { icon: "⚡", label: "Acceleration", value: "2.6s",      sub: "America's muscle, ultimate speed target" },
    { icon: "🔧", label: "Engine",       value: "6.6L",      sub: "5.6L Twin-Turbo V8" },
    { icon: "💪", label: "Power",        value: "1817 hp",   sub: "1817 hp @ 8,000 RPM" },
    { icon: "🏁", label: "Top Speed",    value: "500+ km/h", sub: "311+ mph claimed" },
    { icon: "👥", label: "Passenger\nCapacity", value: "2", sub: "America's muscle, ultimate speed target" },
  ],
  tabs: ["Performance", "Design", "Safety", "Luxury"],
  navLinks: ["Model", "Services", "Experience", "Contact", "Purchase"],
};
// ─────────────────────────────────────────────────────────────────────────────

export default function CarProductTemplate() {
  const [selectedColor, setSelectedColor] = useState(0);
  const [activeNav, setActiveNav]       = useState("Model");

  return (
    <div style={{
      fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif",
      background: "linear-gradient(135deg, #f8f4f0 0%, #fdebd3 60%, #f5c89a 100%)",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px 0",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;400;600;700;900&family=Barlow:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }

        /* ── CARD ── */
        .tpl-card {
          background: #fff;
          border-radius: 24px;
          width: 900px;
          max-width: 97vw;
          box-shadow: 0 32px 80px rgba(0,0,0,0.13), 0 2px 8px rgba(0,0,0,0.05);
          overflow: hidden;
        }

        /* ── NAV ── */
        .tpl-nav {
          display: flex;
          align-items: center;
          padding: 16px 28px;
          border-bottom: 1px solid #f0ece8;
          gap: 10px;
        }
        .tpl-logo {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900; font-size: 20px;
          color: #1a1a1a; letter-spacing: -0.5px;
          margin-right: 10px; white-space: nowrap; line-height: 1;
        }
        .tpl-logo span  { color: #e87b2a; }
        .tpl-logo small {
          font-size: 9px; color: #bbb; font-weight: 400;
          display: block; letter-spacing: 1.2px; margin-top: 1px;
        }
        .tpl-icon-btn {
          width: 30px; height: 30px; border-radius: 50%;
          border: 1px solid #e8e4e0; background: #fafafa;
          display: flex; align-items: center; justify-content: center;
          font-size: 13px; cursor: pointer;
          transition: background 0.15s;
          flex-shrink: 0;
        }
        .tpl-icon-btn:hover { background: #f0ece8; }
        .tpl-nav-links { display: flex; gap: 4px; flex: 1; }
        .tpl-nav-link {
          padding: 6px 14px; border-radius: 20px;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 13.5px; font-weight: 600; letter-spacing: 0.4px;
          cursor: pointer; border: none; background: transparent;
          color: #999; transition: all 0.18s;
        }
        .tpl-nav-link.active { background: #1a1a1a; color: #fff; }
        .tpl-nav-link:hover:not(.active) { color: #1a1a1a; }
        .tpl-nav-right { display: flex; gap: 8px; margin-left: auto; }

        /* ── BODY LAYOUT ── */
        .tpl-body { display: flex; padding: 26px 26px 0; gap: 0; }



        /* ── CENTER ── */
        .tpl-center { flex: 1; padding: 0 18px; min-width: 0; }

        /* ── CAR NAME PLACEHOLDER ── */
        .tpl-name-placeholder {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 2px dashed #d9d3cc;
          border-radius: 12px;
          padding: 12px 18px;
          background: #faf8f6;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
          width: 100%;
          margin-bottom: 6px;
        }
        .tpl-name-placeholder:hover {
          border-color: #e87b2a;
          background: #fff8f3;
        }
        .tpl-name-ph-icon {
          width: 36px; height: 36px; border-radius: 8px;
          background: #f0ece8; display: flex; align-items: center;
          justify-content: center; font-size: 17px; flex-shrink: 0;
        }
        .tpl-name-ph-text {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900; font-size: 28px;
          color: #c8c0b8; letter-spacing: -0.5px;
          text-transform: uppercase; line-height: 1;
        }
        .tpl-name-ph-sub {
          font-family: 'Barlow', sans-serif;
          font-size: 11px; color: #d0cac4;
          font-weight: 400; letter-spacing: 0.3px;
          margin-top: 2px;
        }
        .tpl-tagline {
          font-family: 'Barlow', sans-serif;
          font-size: 12px; color: #bbb; font-weight: 400;
          letter-spacing: 0.2px; margin-bottom: 10px;
          padding-left: 2px;
        }

        /* ── IMAGE PLACEHOLDER ── */
        .tpl-image-placeholder {
          width: 100%;
          height: 210px;
          border-radius: 16px;
          border: 2px dashed #d9d3cc;
          background: repeating-linear-gradient(
            45deg,
            #faf8f6,
            #faf8f6 10px,
            #f5f2ef 10px,
            #f5f2ef 20px
          );
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
          position: relative;
          overflow: hidden;
        }
        .tpl-image-placeholder:hover {
          border-color: #e87b2a;
          background: repeating-linear-gradient(
            45deg,
            #fff8f3,
            #fff8f3 10px,
            #fdebd3 10px,
            #fdebd3 20px
          );
        }
        .tpl-image-ph-icon {
          width: 56px; height: 56px; border-radius: 16px;
          background: #fff; border: 1.5px solid #e8e4e0;
          display: flex; align-items: center; justify-content: center;
          font-size: 26px;
          box-shadow: 0 4px 14px rgba(0,0,0,0.07);
        }
        .tpl-image-ph-label {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 700; font-size: 15px;
          color: #b0a89e; letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        .tpl-image-ph-hint {
          font-family: 'Barlow', sans-serif;
          font-size: 11px; color: #c8c0b8;
          font-weight: 400;
        }
        /* corner badge */
        .tpl-image-ph-badge {
          position: absolute; top: 12px; right: 14px;
          background: #fff; border: 1px solid #e8e4e0;
          border-radius: 20px; padding: 3px 10px;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 10px; color: #bbb; font-weight: 600;
          letter-spacing: 0.5px;
        }

        /* ── RIGHT PANEL ── */
        .tpl-right {
          width: 116px; flex-shrink: 0;
          display: flex; flex-direction: column;
          align-items: flex-end; padding-top: 8px; gap: 10px;
        }
        .tpl-colors-label {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 13px; color: #aaa; font-weight: 600;
          letter-spacing: 0.5px;
        }
        .tpl-swatches { display: flex; gap: 7px; flex-wrap: wrap; justify-content: flex-end; }
        .tpl-swatch {
          width: 22px; height: 22px; border-radius: 50%;
          cursor: pointer; border: 3px solid transparent;
          transition: border-color 0.18s, transform 0.18s;
          box-shadow: 0 2px 6px rgba(0,0,0,0.13);
        }
        .tpl-swatch.active { border-color: #1a1a1a; transform: scale(1.18); }
        .tpl-swatch:hover:not(.active) { transform: scale(1.1); }
        .tpl-color-name {
          font-family: 'Barlow', sans-serif;
          font-size: 10.5px; color: #c0b8b0; text-align: right;
        }
        .tpl-arrows { display: flex; gap: 7px; margin-top: auto; padding-bottom: 10px; }
        .tpl-arrow {
          width: 32px; height: 32px; border-radius: 50%;
          border: 1.5px solid #e0dbd5; background: #fff;
          cursor: pointer; font-size: 14px;
          display: flex; align-items: center; justify-content: center;
          color: #999; transition: all 0.18s;
        }
        .tpl-arrow:hover { background: #1a1a1a; color: #fff; border-color: #1a1a1a; }

        /* ── FEATURES ROW ── */
        .tpl-features-row {
          display: flex; align-items: center;
          padding: 14px 26px 0; gap: 6px;
        }
        .tpl-features-title {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 700; font-size: 13.5px;
          color: #1a1a1a; letter-spacing: 0.4px;
        }
        .tpl-features-info { font-size: 13px; color: #ccc; cursor: pointer; }

        /* ── SPEC CARDS ── */
        .tpl-specs {
          display: flex; gap: 0;
          padding: 10px 10px 22px;
          overflow-x: auto;
        }
        .tpl-spec-card {
          flex: 1; min-width: 106px;
          background: #fafaf9;
          border-radius: 14px;
          padding: 14px 13px 12px;
          margin: 0 5px;
          border: 1.5px solid #f0ece8;
          transition: box-shadow 0.2s, border-color 0.2s;
          cursor: default;
        }
        .tpl-spec-card:hover {
          box-shadow: 0 4px 20px rgba(232,123,42,0.10);
          border-color: #e8c49a;
        }
        .tpl-spec-icon { font-size: 17px; margin-bottom: 5px; }
        .tpl-spec-value {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900; font-size: 21px;
          color: #1a1a1a; letter-spacing: -0.5px; line-height: 1;
        }
        .tpl-spec-label {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 10.5px; color: #aaa;
          font-weight: 600; letter-spacing: 0.4px;
          margin-top: 3px; text-transform: uppercase;
          white-space: pre-line;
        }
        .tpl-spec-sub {
          font-family: 'Barlow', sans-serif;
          font-size: 9.5px; color: #c0b8b0;
          margin-top: 4px; line-height: 1.35;
        }
      `}</style>

      <div className="tpl-card">

        {/* ── NAVBAR ── */}
        <nav className="tpl-nav">
          <div className="tpl-logo">
            Cars<span>24</span>
            <small>PREMIUM CARS</small>
          </div>

          <div style={{ display: "flex", gap: 7, marginRight: 10 }}>
            <div className="tpl-icon-btn">⊞</div>
            <div className="tpl-icon-btn">🔍</div>
          </div>

          <div className="tpl-nav-links">
            {carData.navLinks.map(link => (
              <button
                key={link}
                className={`tpl-nav-link${activeNav === link ? " active" : ""}`}
                onClick={() => setActiveNav(link)}
              >{link}</button>
            ))}
          </div>

          <div className="tpl-nav-right">
            <div className="tpl-icon-btn">🔔</div>
            <div className="tpl-icon-btn">☰</div>
          </div>
        </nav>

        {/* ── BODY ── */}
        <div className="tpl-body">

          {/* CENTER — Name + Image placeholders */}
          <div className="tpl-center">

            {/* ── CAR NAME PLACEHOLDER ── */}
            <div className="tpl-name-placeholder">
              <div className="tpl-name-ph-icon">🚗</div>
              <div>
                <div className="tpl-name-ph-text">Add Car Name</div>
                <div className="tpl-name-ph-sub">e.g. Brand — Model</div>
              </div>
            </div>

            {/* tagline kept from original image */}
            <div className="tpl-tagline">{carData.tagline}</div>

            {/* ── CAR IMAGE PLACEHOLDER ── */}
            <div className="tpl-image-placeholder">
              <div className="tpl-image-ph-badge">📐 Recommended: 1280 × 720 px</div>
              <div className="tpl-image-ph-icon">🖼️</div>
              <div className="tpl-image-ph-label">Add Car Image</div>
              <div className="tpl-image-ph-hint">Upload a high-resolution image of your car</div>
            </div>

          </div>

          {/* RIGHT — Colors + Arrows */}
          <div className="tpl-right">
            <div className="tpl-colors-label">Colors</div>
            <div className="tpl-swatches">
              {carData.colors.map((c, i) => (
                <div
                  key={i}
                  className={`tpl-swatch${selectedColor === i ? " active" : ""}`}
                  style={{ background: c }}
                  onClick={() => setSelectedColor(i)}
                  title={carData.colorNames[i]}
                />
              ))}
            </div>
            <div className="tpl-color-name">{carData.colorNames[selectedColor]}</div>
            <div className="tpl-arrows">
              <button className="tpl-arrow">←</button>
              <button className="tpl-arrow">→</button>
            </div>
          </div>

        </div>{/* end body */}

        {/* ── FEATURES LABEL ── */}
        <div className="tpl-features-row">
          <span className="tpl-features-title">Features</span>
          <span className="tpl-features-info">ⓘ</span>
        </div>

        {/* ── SPEC CARDS ── */}
        <div className="tpl-specs">
          {carData.specs.map((s, i) => (
            <div className="tpl-spec-card" key={i}>
              <div className="tpl-spec-icon">{s.icon}</div>
              <div className="tpl-spec-value">{s.value}</div>
              <div className="tpl-spec-label">{s.label}</div>
              <div className="tpl-spec-sub">{s.sub}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
