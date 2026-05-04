import { useEffect, useRef, useState } from "react";
import { GOLD, NAVY, SAND, WHITE, BORDER, MUTED } from "../constants/colors";
import { PROPS } from "../data/properties";

export default function MapPage({ lang, t, onPropertyClick }) {
  const mapRef             = useRef(null);
  const mapInstanceRef     = useRef(null);
  // A ref so the Leaflet popup (which is outside React) always calls
  // the latest version of onPropertyClick without stale-closure issues
  const onPropertyClickRef = useRef(onPropertyClick);
  const [loading, setLoading] = useState(true);
  const [sel,     setSel]     = useState(null);

  const dir  = lang === "ar" ? "rtl" : "ltr";
  const font = "Cairo, Tajawal, sans-serif";

  // Keep the ref current on every render
  useEffect(() => {
    onPropertyClickRef.current = onPropertyClick;
  }, [onPropertyClick]);

  /* ── Load Leaflet dynamically ── */
  useEffect(() => {
    // Popup "View Details" button now navigates DIRECTLY to the detail page
    window.__krOpenProp = id => {
      const p = PROPS.find(x => x.id === id);
      if (p) onPropertyClickRef.current(p);
    };

    const initMap = () => {
      if (!mapRef.current || mapInstanceRef.current) return;
      const L = window.L;

      const map = L.map(mapRef.current, { center:[23.8859, 45.0792], zoom:5 });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18,
      }).addTo(map);

      PROPS.forEach(p => {
        const icon = L.divIcon({
          html: `<div style="background:#0D1B2A;border:2px solid #C9A84C;border-radius:50%;width:38px;height:38px;display:flex;align-items:center;justify-content:center;font-size:17px;box-shadow:0 4px 12px rgba(0,0,0,.4);cursor:pointer">${p.icon}</div>`,
          className: "", iconSize:[38,38], iconAnchor:[19,19], popupAnchor:[0,-22],
        });

        const popup = L.popup({ maxWidth:230 }).setContent(`
          <div style="font-family:Cairo,sans-serif;direction:rtl;padding:2px 0">
            <div style="font-size:15px;font-weight:700;color:#0D1B2A;margin-bottom:5px">${lang==="ar"?p.titleAr:p.titleEn}</div>
            <div style="font-size:13px;color:#C9A84C;font-weight:700;margin-bottom:5px">${p.price.toLocaleString()} ${lang==="ar"?"ريال":"SAR"}</div>
            <div style="font-size:11px;color:#6B7280;margin-bottom:10px">📍 ${lang==="ar"?p.cityAr:p.cityEn} · ${lang==="ar"?p.nbAr:p.nbEn}</div>
            <div style="display:flex;gap:6px;margin-bottom:10px">
              <span style="background:#F8F4EE;padding:3px 8px;border-radius:6px;font-size:10px;color:#374151">${p.area.toLocaleString()} م²</span>
              ${p.beds>0?`<span style="background:#F8F4EE;padding:3px 8px;border-radius:6px;font-size:10px;color:#374151">🛏️ ${p.beds}</span>`:""}
            </div>
            <button onclick="window.__krOpenProp(${p.id})" style="width:100%;background:#0D1B2A;color:#C9A84C;border:none;border-radius:8px;padding:8px;font-size:12px;font-weight:700;font-family:Cairo,sans-serif;cursor:pointer">
              ${lang==="ar"?"🔍 عرض التفاصيل":"🔍 View Details"}
            </button>
          </div>
        `);

        L.marker([p.lat, p.lng], { icon })
          .addTo(map)
          .bindPopup(popup)
          .on("click", () => setSel(p));
      });

      mapInstanceRef.current = map;
      setLoading(false);
    };

    const loadLeaflet = () => {
      if (!document.getElementById("lf-css")) {
        const lnk  = document.createElement("link");
        lnk.id     = "lf-css";
        lnk.rel    = "stylesheet";
        lnk.href   = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        document.head.appendChild(lnk);
      }
      if (window.L) { initMap(); return; }
      const sc    = document.createElement("script");
      sc.id       = "lf-js";
      sc.src      = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      sc.onload   = initMap;
      sc.onerror  = () => setLoading(false);
      document.head.appendChild(sc);
    };

    loadLeaflet();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
      delete window.__krOpenProp;
    };
  }, [lang]);

  const mapH = sel ? "calc(100vh - 340px)" : "calc(100vh - 230px)";

  return (
    <div style={{ background:SAND, minHeight:"100vh", direction:dir, fontFamily:font }}>

      {/* Page header */}
      <div style={{ background:NAVY, padding:"22px 24px", textAlign:"center" }}>
        <h1 style={{ color:GOLD, fontSize:26, fontWeight:800 }}>{t.mapTitle}</h1>
        <p  style={{ color:"rgba(255,255,255,.5)", fontSize:13, marginTop:6 }}>{t.mapSub}</p>
      </div>

      {/* Map + Sidebar */}
      <div style={{ display:"flex", height:mapH, transition:"height .3s" }}>

        {/* Sidebar list */}
        <div className="kr-map-sidebar" style={{ width:300, background:WHITE, overflowY:"auto", flexShrink:0, borderInlineEnd:`1px solid ${BORDER}`, display:"flex", flexDirection:"column" }}>
          <div style={{ padding:"12px 16px", background:SAND, borderBottom:`1px solid ${BORDER}`, fontSize:12, fontWeight:600, color:"#374151", flexShrink:0 }}>
            {t.sidebarTitle} ({PROPS.length})
          </div>
          {PROPS.map(p => (
            <div
              key={p.id}
              className="kr-sidebar-item"
              onClick={() => {
                setSel(p);
                mapInstanceRef.current?.setView([p.lat, p.lng], 10);
              }}
              style={{
                padding: "12px 14px",
                borderBottom: `1px solid #F3F4F6`,
                background: sel?.id === p.id ? "#FFF8E7" : WHITE,
                borderInlineStart: sel?.id === p.id ? `3px solid ${GOLD}` : "3px solid transparent",
                transition: "all .15s",
              }}
            >
              <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                <div style={{ background:p.grad, borderRadius:10, width:42, height:42, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>
                  {p.icon}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:12, fontWeight:600, color:"#1A1A2A", lineHeight:1.3, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                    {lang === "ar" ? p.titleAr : p.titleEn}
                  </div>
                  <div style={{ fontSize:10, color:"#9CA3AF", marginTop:2 }}>📍 {lang==="ar" ? p.cityAr : p.cityEn}</div>
                  <div style={{ fontSize:11, color:GOLD, fontWeight:700, marginTop:2 }}>{p.price.toLocaleString()} {t.sar}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Map container */}
        <div style={{ flex:1, position:"relative" }}>
          {loading && (
            <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", background:SAND, zIndex:10 }}>
              <div className="kr-spin" style={{ width:36, height:36, border:`3px solid ${BORDER}`, borderTopColor:GOLD, borderRadius:"50%", marginBottom:14 }} />
              <div style={{ color:MUTED, fontSize:13 }}>{t.loadingMap}</div>
            </div>
          )}
          <div ref={mapRef} style={{ width:"100%", height:"100%" }} />
        </div>
      </div>

      {/* Selected property strip */}
      {sel && (
        <div style={{ background:NAVY, padding:"16px 24px", display:"flex", gap:16, alignItems:"center", flexWrap:"wrap", boxShadow:"0 -4px 20px rgba(0,0,0,.2)", direction:dir, fontFamily:font }}>
          <div style={{ fontSize:30 }}>{sel.icon}</div>
          <div style={{ flex:1, minWidth:180 }}>
            <div style={{ color:"#fff", fontSize:15, fontWeight:700, lineHeight:1.3 }}>
              {lang==="ar" ? sel.titleAr : sel.titleEn}
            </div>
            <div style={{ color:"rgba(255,255,255,.45)", fontSize:11, marginTop:3 }}>
              📍 {lang==="ar" ? sel.cityAr : sel.cityEn} · {lang==="ar" ? sel.nbAr : sel.nbEn}
            </div>
          </div>
          <div style={{ color:GOLD, fontSize:20, fontWeight:900, whiteSpace:"nowrap" }}>
            {sel.price.toLocaleString()} {t.sar}
          </div>
          {/* This button now correctly navigates to the detail page */}
          <button
            onClick={() => onPropertyClick(sel)}
            className="kr-btn"
            style={{ background:GOLD, color:NAVY, border:"none", borderRadius:12, padding:"11px 22px", fontSize:13, fontWeight:800, fontFamily:font, cursor:"pointer", flexShrink:0 }}
          >
            {t.viewDetails}
          </button>
          <button
            onClick={() => setSel(null)}
            style={{ background:"none", border:"none", color:"rgba(255,255,255,.35)", fontSize:20, cursor:"pointer", padding:"0 4px", flexShrink:0 }}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}