import { GOLD, DARK } from "../constants/colors";
import { CATS } from "../data/properties";

export default function Footer({ lang, t }) {
  const dir  = lang === "ar" ? "rtl" : "ltr";
  const font = "Cairo, Tajawal, sans-serif";

  return (
    <footer style={{ background:DARK,color:"#fff",direction:dir,fontFamily:font }}>
      <div style={{ maxWidth:1280,margin:"0 auto",padding:"52px 24px 28px" }}>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:40,marginBottom:44 }}>

          {/* Brand column */}
          <div>
            <div style={{ color:GOLD,fontSize:21,fontWeight:900,marginBottom:4 }}>{t.brand}</div>
            <div style={{ color:"rgba(201,168,76,.38)",fontSize:9,letterSpacing:3,marginBottom:18 }}>{t.brandSub}</div>
            <p style={{ color:"rgba(255,255,255,.4)",fontSize:13,lineHeight:1.9 }}>{t.footerAbout}</p>
            <div style={{ display:"flex",gap:10,marginTop:20 }}>
              {["𝕏","📘","📸","▶️"].map((ic, i) => (
                <div key={i} style={{ width:36,height:36,borderRadius:10,background:"rgba(201,168,76,.1)",border:"1px solid rgba(201,168,76,.18)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:13 }}>
                  {ic}
                </div>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 style={{ color:GOLD,fontSize:14,fontWeight:700,marginBottom:18 }}>{t.footerLinks}</h3>
            <div style={{ display:"flex",flexDirection:"column",gap:11 }}>
              {t.navLinks.map((label, i) => (
                <div
                  key={i}
                  style={{ color:"rgba(255,255,255,.42)",fontSize:13,cursor:"pointer",transition:"color .2s" }}
                  onMouseEnter={e => (e.target.style.color = GOLD)}
                  onMouseLeave={e => (e.target.style.color = "rgba(255,255,255,.42)")}
                >
                  {label}
                </div>
              ))}
            </div>
          </div>

          {/* Property types */}
          <div>
            <h3 style={{ color:GOLD,fontSize:14,fontWeight:700,marginBottom:18 }}>{t.propTypes}</h3>
            <div style={{ display:"flex",flexDirection:"column",gap:11 }}>
              {CATS.filter(c => c.key !== "all").map(c => (
                <div key={c.key} style={{ display:"flex",alignItems:"center",gap:8,color:"rgba(255,255,255,.42)",fontSize:13,cursor:"pointer" }}>
                  <span style={{ fontSize:14 }}>{c.icon}</span>
                  <span>{lang === "ar" ? c.ar : c.en}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact info */}
          <div>
            <h3 style={{ color:GOLD,fontSize:14,fontWeight:700,marginBottom:18 }}>{t.footerContact}</h3>
            <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
              {[
                ["📍", t.addressLine, false,    null],
                ["📞", t.phoneLine,   true,     null],
                ["✉️", t.emailLine,   false,    null],
                ["💬", "+966 55 987 6543", true, "#25D366"],
              ].map(([icon, value, isLtr, color], i) => (
                <div key={i} style={{ display:"flex",alignItems:"flex-start",gap:10 }}>
                  <span style={{ fontSize:16,marginTop:1,flexShrink:0 }}>{icon}</span>
                  <span style={{ color:color||"rgba(255,255,255,.42)",fontSize:13,lineHeight:1.6,direction:isLtr?"ltr":"inherit",fontWeight:color?600:400 }}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop:"1px solid rgba(255,255,255,.07)",paddingTop:22,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12 }}>
          <div style={{ color:"rgba(255,255,255,.25)",fontSize:12 }}>{t.footerCopy}</div>
          <div style={{ color:"rgba(255,255,255,.18)",fontSize:11 }}>{t.footerMade}</div>
        </div>
      </div>
    </footer>
  );
}