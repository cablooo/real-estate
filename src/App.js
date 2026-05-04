import { useState, useEffect } from "react";

// Data & translations
import { T }              from "./data/translations";
import { SAND, GREEN }    from "./constants/colors";

// Utilities
import { injectGlobalStyles } from "./utils/globalStyles";

// Shared components
import Header from "./components/Header";
import Footer from "./components/Footer";

// Pages
import HomePage   from "./pages/HomePage";
import DetailPage from "./pages/DetailPage";
import MapPage    from "./pages/MapPage";

export default function App() {
  const [page,    setPage]    = useState("home");   // "home" | "detail" | "map"
  const [selProp, setSelProp] = useState(null);     // selected property object
  const [lang,    setLang]    = useState("ar");     // "ar" | "en"

  const t   = T[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  // Inject global CSS once on mount
  useEffect(() => { injectGlobalStyles(); }, []);

  const openProperty = (prop) => {
    setSelProp(prop);
    setPage("detail");
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setPage("home");
    window.scrollTo(0, 0);
  };

  const navigate = (pg) => {
    setPage(pg);
    window.scrollTo(0, 0);
  };

  return (
    <div dir={dir} style={{ fontFamily:"Cairo, Tajawal, sans-serif", background:SAND, minHeight:"100vh" }}>

      {/* ── Top navigation ── */}
      <Header
        lang={lang}
        setLang={setLang}
        page={page}
        setPage={navigate}
        t={t}
      />

      {/* ── Page router ── */}
      {page === "home" && (
        <HomePage
          lang={lang}
          t={t}
          onPropertyClick={openProperty}
        />
      )}

      {page === "detail" && selProp && (
        <DetailPage
          prop={selProp}
          lang={lang}
          t={t}
          onBack={goHome}
        />
      )}

      {page === "map" && (
        <MapPage
          lang={lang}
          t={t}
          onPropertyClick={openProperty}
        />
      )}

      {/* ── Footer (shown on every page) ── */}
      <Footer lang={lang} t={t} />

      {/* ── WhatsApp floating button ── */}
      <a
        href="https://wa.me/966112345678"
        className="kr-pulse"
        style={{
          position:   "fixed",
          bottom:     24,
          [lang === "ar" ? "left" : "right"]: 24,
          width:  54,
          height: 54,
          borderRadius: "50%",
          background: GREEN,
          display:    "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize:    24,
          textDecoration: "none",
          boxShadow: "0 6px 24px rgba(37,211,102,.4)",
          zIndex: 998,
        }}
      >
        💬
      </a>
    </div>
  );
}
