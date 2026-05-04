import { useEffect } from "react";
import { GOLD, NAVY, SAND, WHITE, MUTED, GREEN } from "../constants/colors";
import { CATS } from "../data/properties";

export default function DetailPage({ prop, lang, t, onBack }) {
  const dir  = lang === "ar" ? "rtl" : "ltr";
  const font = "Cairo, Tajawal, sans-serif";

  // Scroll to top on mount
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const title  = lang === "ar" ? prop.titleAr : prop.titleEn;
  const city   = lang === "ar" ? prop.cityAr  : prop.cityEn;
  const nb     = lang === "ar" ? prop.nbAr    : prop.nbEn;
  const desc   = lang === "ar" ? prop.descAr  : prop.descEn;
  const feats  = lang === "ar" ? prop.featAr  : prop.featEn;
  const isRent = prop.priceType === "rent";
  const cat    = CATS.find(c => c.key === prop.type) || CATS[0];

  const infoCards = [
    { icon:"📐", label:t.areaLabel,  val:`${prop.area.toLocaleString()} ${t.sqm}` },
    ...(prop.beds    > 0 ? [{ icon:"🛏️", label:t.beds,       val:prop.beds    }] : []),
    ...(prop.baths   > 0 ? [{ icon:"🚿", label:t.baths,      val:prop.baths   }] : []),
    ...(prop.parking > 0 ? [{ icon:"🚗", label:t.parking,    val:prop.parking }] : []),
    ...(prop.floors  > 0 ? [{ icon:"🏗️", label:t.floorLabel, val:prop.floors  }] : []),
    ...(prop.year        ? [{ icon:"📅", label:t.yearLabel,   val:prop.year    }] : []),
  ];

  return (
    <div style={{ background:SAND,minHeight:"100vh",direction:dir,fontFamily:font }}>

      {/* ── Banner ── */}
      <div style={{ background:prop.grad,position:"relative",overflow:"hidden" }}>
        <div style={{ maxWidth:1280,margin:"0 auto",padding:"44px 24px",display:"flex",gap:32,alignItems:"center",flexWrap:"wrap" }}>

          {/* Property icon */}
          <div style={{ width:130,height:130,borderRadius:22,background:"rgba(255,255,255,.12)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:60,backdropFilter:"blur(10px)",border:"1px solid rgba(255,255,255,.18)",flexShrink:0 }}>
            {prop.icon}
          </div>

          <div style={{ flex:1,minWidth:240 }}>
            {/* Back button */}
            <div onClick={onBack} className="kr-btn" style={{ color:"rgba(255,255,255,.65)",fontSize:13,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:6,marginBottom:14 }}>
              ← {t.backHome}
            </div>

            {/* Badges */}
            <div style={{ display:"flex",gap:8,marginBottom:10,flexWrap:"wrap" }}>
              <span style={{ background:isRent?"#2D6A4F":GOLD,color:"#fff",fontSize:11,fontWeight:700,padding:"4px 14px",borderRadius:100 }}>
                {isRent ? t.forRent : t.forSale}
              </span>
              <span style={{ background:"rgba(255,255,255,.14)",color:"#fff",fontSize:11,padding:"4px 14px",borderRadius:100,backdropFilter:"blur(6px)" }}>
                {lang === "ar" ? cat.ar : cat.en}
              </span>
            </div>

            <h1 style={{ color:"#fff",fontSize:"clamp(20px,3vw,30px)",fontWeight:800,lineHeight:1.3,marginBottom:10 }}>
              {title}
            </h1>
            <div style={{ color:"rgba(255,255,255,.65)",fontSize:14 }}>📍 {city} · {nb}</div>

            {/* Price */}
            <div style={{ marginTop:18 }}>
              <span style={{ color:"#F8F4EE",fontSize:30,fontWeight:900 }}>{prop.price.toLocaleString()}</span>
              <span style={{ color:"rgba(255,255,255,.55)",fontSize:15,marginInlineStart:8 }}>{t.sar} {isRent && t.monthly}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Content ── */}
      <div style={{ maxWidth:1280,margin:"0 auto",padding:"36px 24px 60px" }}>
        <div className="kr-detail-grid" style={{ display:"grid",gridTemplateColumns:"1fr min(340px,100%)",gap:28,alignItems:"start" }}>

          {/* LEFT COLUMN */}
          <div style={{ display:"flex",flexDirection:"column",gap:24 }}>

            {/* Info cards */}
            <div style={{ background:WHITE,borderRadius:20,padding:26,boxShadow:"0 4px 20px rgba(13,27,42,.06)" }}>
              <h2 style={{ fontSize:17,fontWeight:700,color:NAVY,marginBottom:18 }}>{t.propDetails}</h2>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:14 }}>
                {infoCards.map((card, i) => (
                  <div key={i} style={{ background:SAND,borderRadius:14,padding:16,textAlign:"center" }}>
                    <div style={{ fontSize:22,marginBottom:8 }}>{card.icon}</div>
                    <div style={{ fontSize:17,fontWeight:800,color:NAVY }}>{card.val}</div>
                    <div style={{ fontSize:11,color:MUTED,marginTop:4 }}>{card.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div style={{ background:WHITE,borderRadius:20,padding:26,boxShadow:"0 4px 20px rgba(13,27,42,.06)" }}>
              <h2 style={{ fontSize:17,fontWeight:700,color:NAVY,marginBottom:14 }}>{t.desc}</h2>
              <p style={{ color:"#4B5563",lineHeight:2,fontSize:15 }}>{desc}</p>
            </div>

            {/* Features */}
            <div style={{ background:WHITE,borderRadius:20,padding:26,boxShadow:"0 4px 20px rgba(13,27,42,.06)" }}>
              <h2 style={{ fontSize:17,fontWeight:700,color:NAVY,marginBottom:18 }}>{t.features}</h2>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(170px,1fr))",gap:10 }}>
                {feats.map((f, i) => (
                  <div key={i} className="kr-feat" style={{ display:"flex",alignItems:"center",gap:10,background:SAND,borderRadius:12,padding:"12px 14px" }}>
                    <span style={{ color:GOLD,fontSize:16,flexShrink:0 }}>✓</span>
                    <span style={{ fontSize:13,color:"#374151",fontWeight:500 }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div style={{ background:WHITE,borderRadius:20,padding:26,boxShadow:"0 4px 20px rgba(13,27,42,.06)" }}>
              <h2 style={{ fontSize:17,fontWeight:700,color:NAVY,marginBottom:14 }}>{t.location}</h2>
              <div style={{ display:"flex",gap:12,flexWrap:"wrap" }}>
                {[
                  { label:t.city,         val:city },
                  { label:t.neighborhood, val:nb   },
                  { label:lang==="ar"?"الإحداثيات":"Coordinates", val:`${prop.lat.toFixed(4)}, ${prop.lng.toFixed(4)}` },
                ].map((item, i) => (
                  <div key={i} style={{ background:SAND,borderRadius:12,padding:"12px 18px",flex:1,minWidth:120 }}>
                    <div style={{ fontSize:11,color:"#9CA3AF",marginBottom:4 }}>{item.label}</div>
                    <div style={{ fontSize:14,fontWeight:700,color:NAVY,direction:"ltr",textAlign:lang==="ar"?"right":"left" }}>{item.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — Contact sidebar */}
          <div className="kr-contact-sticky" style={{ position:"sticky",top:88 }}>
            <div style={{ background:NAVY,borderRadius:20,padding:26,boxShadow:"0 8px 40px rgba(13,27,42,.22)" }}>
              <h2 style={{ color:GOLD,fontSize:17,fontWeight:700,marginBottom:6 }}>{t.contactTitle}</h2>
              <p style={{ color:"rgba(255,255,255,.45)",fontSize:12,marginBottom:22 }}>{t.contactSub}</p>

              <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
                <a href="https://wa.me/966112345678" className="kr-btn"
                  style={{ display:"flex",alignItems:"center",justifyContent:"center",gap:10,background:GREEN,color:"#fff",borderRadius:14,padding:"14px 20px",fontSize:14,fontWeight:700,fontFamily:font,textDecoration:"none" }}>
                  💬 {t.whatsapp}
                </a>
                <a href="tel:+966112345678" className="kr-btn"
                  style={{ display:"flex",alignItems:"center",justifyContent:"center",gap:10,background:"rgba(201,168,76,.13)",color:GOLD,border:"1.5px solid rgba(201,168,76,.28)",borderRadius:14,padding:"14px 20px",fontSize:14,fontWeight:700,fontFamily:font,textDecoration:"none" }}>
                  📞 {t.call}
                </a>
                <a href="mailto:info@kingdom-realty.sa" className="kr-btn"
                  style={{ display:"flex",alignItems:"center",justifyContent:"center",gap:10,background:"rgba(255,255,255,.05)",color:"rgba(255,255,255,.65)",border:"1.5px solid rgba(255,255,255,.1)",borderRadius:14,padding:"14px 20px",fontSize:14,fontWeight:700,fontFamily:font,textDecoration:"none" }}>
                  ✉️ {t.emailBtn}
                </a>
              </div>

              {/* Phone */}
              <div style={{ marginTop:22,paddingTop:18,borderTop:"1px solid rgba(255,255,255,.1)" }}>
                <div style={{ color:"rgba(255,255,255,.35)",fontSize:11,marginBottom:6 }}>{t.phoneLabel}</div>
                <div style={{ color:GOLD,fontSize:16,fontWeight:700,direction:"ltr",textAlign:lang==="ar"?"right":"left" }}>+966 11 234 5678</div>
              </div>

              {/* Social icons */}
              <div style={{ marginTop:14,paddingTop:14,borderTop:"1px solid rgba(255,255,255,.08)",display:"flex",gap:10,justifyContent:"center" }}>
                {["🐦","📘","📸","▶️"].map((ic, i) => (
                  <div key={i} style={{ width:36,height:36,borderRadius:10,background:"rgba(201,168,76,.1)",border:"1px solid rgba(201,168,76,.2)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:14 }}>
                    {ic}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}