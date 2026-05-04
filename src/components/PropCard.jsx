import { GOLD, NAVY, MUTED } from "../constants/colors";
import { CATS } from "../data/properties";

export default function PropCard({ prop, lang, t, onClick }) {
  const dir   = lang === "ar" ? "rtl" : "ltr";
  const font  = "Cairo, Tajawal, sans-serif";
  const title  = lang === "ar" ? prop.titleAr : prop.titleEn;
  const city   = lang === "ar" ? prop.cityAr  : prop.cityEn;
  const nb     = lang === "ar" ? prop.nbAr    : prop.nbEn;
  const isRent = prop.priceType === "rent";
  const cat    = CATS.find(c => c.key === prop.type) || CATS[0];

  return (
    <div
      className="kr-lift"
      onClick={onClick}
      style={{ background:"#fff",borderRadius:20,overflow:"hidden",boxShadow:"0 4px 24px rgba(13,27,42,.07)",direction:dir,fontFamily:font }}
    >
      {/* Image / gradient hero */}
      <div style={{ background:prop.grad,height:175,display:"flex",alignItems:"center",justifyContent:"center",position:"relative" }}>
        <span style={{ fontSize:52 }}>{prop.icon}</span>

        {/* Sale / Rent badge */}
        <div style={{ position:"absolute",top:14,[dir==="rtl"?"right":"left"]:14,background:isRent?"#2D6A4F":GOLD,color:"#fff",fontSize:10,fontWeight:800,padding:"4px 12px",borderRadius:100,letterSpacing:.5 }}>
          {isRent ? t.forRent : t.forSale}
        </div>

        {/* Type badge */}
        <div style={{ position:"absolute",top:14,[dir==="rtl"?"left":"right"]:14,background:"rgba(255,255,255,.13)",color:"#fff",fontSize:10,padding:"4px 10px",borderRadius:100,backdropFilter:"blur(6px)" }}>
          {lang === "ar" ? cat.ar : cat.en}
        </div>

        {/* Area badge */}
        <div style={{ position:"absolute",bottom:12,[dir==="rtl"?"left":"right"]:12,background:"rgba(0,0,0,.35)",color:"#fff",fontSize:11,padding:"4px 10px",borderRadius:100 }}>
          {prop.area.toLocaleString()} {t.sqm}
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding:"18px 18px 16px" }}>
        <div style={{ fontSize:11,color:GOLD,marginBottom:8,display:"flex",alignItems:"center",gap:4 }}>
          <span>📍</span><span>{city} · {nb}</span>
        </div>

        <h3 style={{ fontSize:15,fontWeight:700,color:"#1A1A2A",lineHeight:1.4,marginBottom:12,minHeight:40 }}>
          {title}
        </h3>

        {/* Specs row */}
        <div style={{ display:"flex",gap:10,marginBottom:14,flexWrap:"wrap" }}>
          {prop.beds > 0 && (
            <div style={{ display:"flex",alignItems:"center",gap:4,color:MUTED,fontSize:12 }}>
              <span>🛏️</span><span>{prop.beds} {t.beds}</span>
            </div>
          )}
          {prop.baths > 0 && (
            <div style={{ display:"flex",alignItems:"center",gap:4,color:MUTED,fontSize:12 }}>
              <span>🚿</span><span>{prop.baths} {t.baths}</span>
            </div>
          )}
          {prop.parking > 0 && (
            <div style={{ display:"flex",alignItems:"center",gap:4,color:MUTED,fontSize:12 }}>
              <span>🚗</span><span>{prop.parking} {t.parking}</span>
            </div>
          )}
        </div>

        {/* Price row */}
        <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexWrap:"wrap" }}>
          <div>
            <div style={{ fontSize:20,fontWeight:900,color:NAVY }}>{prop.price.toLocaleString()}</div>
            <div style={{ fontSize:10,color:MUTED }}>{t.sar} {isRent && t.monthly}</div>
          </div>
          <button
            className="kr-btn"
            style={{ background:NAVY,color:GOLD,border:"none",padding:"9px 18px",borderRadius:10,fontSize:12,fontWeight:700,fontFamily:font,cursor:"pointer" }}
          >
            {t.viewDetails}
          </button>
        </div>
      </div>
    </div>
  );
}