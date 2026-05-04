import { useState } from "react";
import { GOLD, NAVY, WHITE } from "../constants/colors";

export default function Hero({ lang, t, onSearch }) {
  const [q, setQ] = useState("");
  const dir  = lang === "ar" ? "rtl" : "ltr";
  const font = "Cairo, Tajawal, sans-serif";

  return (
    <div
      className="kr-pattern"
      style={{
        background: "linear-gradient(135deg,#0D1B2A 0%,#1a2f4a 55%,#0D1B2A 100%)",
        padding: "76px 24px 64px",
        textAlign: "center",
        direction: dir,
        fontFamily: font,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative glows */}
      <div style={{ position:"absolute",top:-100,left:"8%",width:320,height:320,borderRadius:"50%",background:"radial-gradient(circle,rgba(201,168,76,.13) 0%,transparent 70%)",pointerEvents:"none" }} />
      <div style={{ position:"absolute",bottom:-80,right:"6%",width:260,height:260,borderRadius:"50%",background:"radial-gradient(circle,rgba(201,168,76,.09) 0%,transparent 70%)",pointerEvents:"none" }} />

      <div style={{ position:"relative",zIndex:1,maxWidth:780,margin:"0 auto" }}>
        {/* Country label */}
        <div className="kr-fade" style={{ color:GOLD,fontSize:12,letterSpacing:4,marginBottom:22,opacity:.85,fontWeight:500 }}>
          🇸🇦 &nbsp; المملكة العربية السعودية — رؤية ٢٠٣٠
        </div>

        {/* Title */}
        <h1 className="kr-fade krd1" style={{ color:WHITE,fontSize:"clamp(30px,5vw,54px)",fontWeight:900,lineHeight:1.25,marginBottom:14 }}>
          {t.heroTitle}
        </h1>

        {/* Subtitle */}
        <p className="kr-fade krd2" style={{ color:"rgba(255,255,255,.58)",fontSize:16,marginBottom:40,lineHeight:1.8 }}>
          {t.heroSub}
        </p>

        {/* Search bar */}
        <div
          className="kr-fade krd3"
          style={{ display:"flex",background:WHITE,borderRadius:16,overflow:"hidden",maxWidth:580,margin:"0 auto",boxShadow:"0 20px 60px rgba(0,0,0,.3)",direction:dir }}
        >
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            onKeyDown={e => e.key === "Enter" && onSearch(q)}
            placeholder={t.searchPlaceholder}
            style={{ flex:1,border:"none",padding:"17px 22px",fontSize:14,fontFamily:font,color:"#1A1A2A",background:"transparent",direction:dir }}
          />
          <button
            onClick={() => onSearch(q)}
            className="kr-btn"
            style={{ background:GOLD,color:NAVY,border:"none",padding:"17px 26px",fontSize:14,fontWeight:800,fontFamily:font,cursor:"pointer",flexShrink:0 }}
          >
            🔍 {t.searchBtn}
          </button>
        </div>

        {/* Stats row */}
        <div className="kr-fade krd4" style={{ display:"flex",justifyContent:"center",gap:36,marginTop:48,flexWrap:"wrap" }}>
          {t.stats.map(([value, label], i) => (
            <div key={i} style={{ textAlign:"center" }}>
              <div style={{ color:GOLD,fontSize:26,fontWeight:900 }}>{value}</div>
              <div style={{ color:"rgba(255,255,255,.45)",fontSize:11,marginTop:4 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}