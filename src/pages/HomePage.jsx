import { useState } from "react";
import Hero from "../components/Hero";
import PropCard from "../components/PropCard";
import { GOLD, NAVY, SAND, WHITE, BORDER, MUTED } from "../constants/colors";
import { CATS, CITIES, PROPS } from "../data/properties";

export default function HomePage({ lang, t, onPropertyClick }) {
  const [activeQ, setActiveQ] = useState("");
  const [cat,     setCat]     = useState("all");
  const [cityF,   setCityF]   = useState("all");
  const [status,  setStatus]  = useState("all");
  const [sort,    setSort]    = useState("newest");

  const dir  = lang === "ar" ? "rtl" : "ltr";
  const font = "Cairo, Tajawal, sans-serif";

  /* ── Filtering & sorting ── */
  const filtered = PROPS.filter(p => {
    if (cat    !== "all" && p.type      !== cat)    return false;
    if (cityF  !== "all" && p.cityAr   !== cityF)   return false;
    if (status === "sale" && p.priceType !== "sale") return false;
    if (status === "rent" && p.priceType !== "rent") return false;
    if (activeQ) {
      const s = activeQ.toLowerCase();
      const haystack = [p.titleAr, p.titleEn, p.cityAr, p.cityEn, p.nbAr, p.nbEn].join(" ").toLowerCase();
      if (!haystack.includes(s)) return false;
    }
    return true;
  }).sort((a, b) => {
    if (sort === "priceH") return b.price  - a.price;
    if (sort === "priceL") return a.price  - b.price;
    if (sort === "area")   return b.area   - a.area;
    return b.id - a.id; // newest
  });

  return (
    <div style={{ background:SAND,minHeight:"100vh",fontFamily:font,direction:dir }}>
      {/* Hero with search */}
      <Hero lang={lang} t={t} onSearch={q => setActiveQ(q)} />

      {/* ── Sticky filter bar ── */}
      <div style={{ background:WHITE,borderBottom:`1px solid ${BORDER}`,position:"sticky",top:68,zIndex:200 }}>
        <div style={{ maxWidth:1280,margin:"0 auto",padding:"0 24px" }}>

          {/* Category pills */}
          <div style={{ display:"flex",gap:8,overflowX:"auto",padding:"14px 0 6px",scrollbarWidth:"none" }}>
            {CATS.map(c => (
              <div
                key={c.key}
                className="kr-cat"
                onClick={() => setCat(c.key)}
                style={{
                  display:"flex", alignItems:"center", gap:6,
                  padding:"8px 16px", borderRadius:100,
                  border:"1.5px solid",
                  borderColor: cat === c.key ? GOLD : BORDER,
                  background:  cat === c.key ? GOLD : "transparent",
                  color:        cat === c.key ? "#fff" : "#4B5563",
                  fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:font,
                }}
              >
                <span style={{ fontSize:14 }}>{c.icon}</span>
                <span>{lang === "ar" ? c.ar : c.en}</span>
              </div>
            ))}
          </div>

          {/* Second row: city | status | sort | count */}
          <div style={{ display:"flex",gap:10,padding:"8px 0 14px",flexWrap:"wrap",alignItems:"center" }}>

            {/* City selector */}
            <select
              value={cityF}
              onChange={e => setCityF(e.target.value)}
              style={{ border:`1.5px solid ${BORDER}`,borderRadius:10,padding:"8px 14px",fontSize:13,fontFamily:font,background:WHITE,color:"#4B5563",cursor:"pointer" }}
            >
              <option value="all">{t.allCities}</option>
              {CITIES.map(c => (
                <option key={c.ar} value={c.ar}>{lang === "ar" ? c.ar : c.en}</option>
              ))}
            </select>

            {/* Sale / Rent toggle */}
            <div style={{ display:"flex",gap:3,background:"#F3F4F6",borderRadius:10,padding:3 }}>
              {[["all", t.allStatus], ["sale", t.forSale], ["rent", t.forRent]].map(([v, label]) => (
                <button
                  key={v}
                  onClick={() => setStatus(v)}
                  style={{ border:"none",borderRadius:8,padding:"6px 14px",fontSize:12,fontFamily:font,fontWeight:status===v?700:400,background:status===v?NAVY:"transparent",color:status===v?GOLD:"#6B7280",cursor:"pointer" }}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Sort */}
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              style={{ border:`1.5px solid ${BORDER}`,borderRadius:10,padding:"8px 14px",fontSize:13,fontFamily:font,background:WHITE,color:"#4B5563",cursor:"pointer",marginInlineStart:"auto" }}
            >
              <option value="newest">{t.sortNewest}</option>
              <option value="priceH">{t.sortPriceH}</option>
              <option value="priceL">{t.sortPriceL}</option>
              <option value="area">{t.sortArea}</option>
            </select>

            {/* Count */}
            <div style={{ fontSize:12,color:MUTED,whiteSpace:"nowrap" }}>{filtered.length} {t.found}</div>
          </div>
        </div>
      </div>

      {/* ── Property grid ── */}
      <div style={{ maxWidth:1280,margin:"0 auto",padding:"36px 24px 60px" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign:"center",padding:"80px 0",color:"#9CA3AF" }}>
            <div style={{ fontSize:44,marginBottom:16 }}>🔍</div>
            <div style={{ fontSize:17 }}>{t.noResults}</div>
          </div>
        ) : (
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:24 }}>
            {filtered.map((p, i) => (
              <div key={p.id} className={`kr-fade krd${Math.min((i % 4) + 1, 5)}`}>
                <PropCard prop={p} lang={lang} t={t} onClick={() => onPropertyClick(p)} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}