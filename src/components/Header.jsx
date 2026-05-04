import { useState, useEffect } from "react";
import { GOLD, NAVY } from "../constants/colors";

export default function Header({ lang, setLang, page, setPage, t }) {
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [isMobile,    setIsMobile]    = useState(window.innerWidth < 768);

  const dir  = lang === "ar" ? "rtl" : "ltr";
  const font = "Cairo, Tajawal, sans-serif";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Close menu when navigating
  const navigate = (pg) => {
    setPage(pg);
    setMenuOpen(false);
  };

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [menuOpen]);

  const navItems = [
    { pg: "home", label: t.home },
    { pg: "map",  label: t.mapPage },
  ];

  return (
    <>
      <header
        style={{
          position: "sticky", top: 0, zIndex: 1000,
          background: scrolled ? "rgba(13,27,42,.97)" : NAVY,
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(201,168,76,.18)",
          transition: "background .3s",
          direction: dir,
        }}
      >
        <div
          style={{
            maxWidth: 1280, margin: "0 auto",
            padding: "0 20px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            height: 64, fontFamily: font,
          }}
        >
          {/* Logo */}
          <div onClick={() => navigate("home")} style={{ cursor: "pointer", flexShrink: 0 }}>
            <div style={{ color: GOLD, fontSize: isMobile ? 17 : 20, fontWeight: 800, lineHeight: 1.1 }}>
              {t.brand}
            </div>
            {!isMobile && (
              <div style={{ color: "rgba(201,168,76,.4)", fontSize: 9, letterSpacing: 3, marginTop: 2 }}>
                {t.brandSub}
              </div>
            )}
          </div>

          {/* Desktop nav */}
          {!isMobile && (
            <nav style={{ display: "flex", gap: 28, alignItems: "center" }}>
              {navItems.map(({ pg, label }) => (
                <span
                  key={pg}
                  className="kr-nav"
                  onClick={() => navigate(pg)}
                  style={{
                    color: page === pg ? GOLD : "rgba(255,255,255,.75)",
                    fontSize: 14,
                    fontWeight: page === pg ? 700 : 400,
                    fontFamily: font,
                  }}
                >
                  {label}
                </span>
              ))}

              {/* Language toggle */}
              <div
                onClick={() => setLang(lang === "ar" ? "en" : "ar")}
                className="kr-btn"
                style={{
                  background: "rgba(201,168,76,.12)",
                  border: "1px solid rgba(201,168,76,.28)",
                  borderRadius: 100, padding: "7px 18px",
                  cursor: "pointer", color: GOLD,
                  fontSize: 13, fontWeight: 700, fontFamily: font,
                  display: "flex", gap: 8, alignItems: "center",
                }}
              >
                <span>{lang === "ar" ? "EN" : "عربي"}</span>
              </div>
            </nav>
          )}

          {/* Mobile right side: lang toggle + burger */}
          {isMobile && (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              {/* Language toggle (always visible) */}
              <div
                onClick={() => setLang(lang === "ar" ? "en" : "ar")}
                style={{
                  background: "rgba(201,168,76,.12)",
                  border: "1px solid rgba(201,168,76,.28)",
                  borderRadius: 100, padding: "6px 14px",
                  cursor: "pointer", color: GOLD,
                  fontSize: 12, fontWeight: 700, fontFamily: font,
                  display: "flex", gap: 6, alignItems: "center",
                }}
              >
                <span>{lang === "ar" ? "EN" : "عربي"}</span>
              </div>

              {/* Burger button */}
              <button
                onClick={e => { e.stopPropagation(); setMenuOpen(o => !o); }}
                style={{
                  background: "none", border: "none",
                  cursor: "pointer", padding: "6px",
                  display: "flex", flexDirection: "column",
                  gap: 5, alignItems: "center", justifyContent: "center",
                  width: 38, height: 38,
                }}
                aria-label="Toggle menu"
              >
                {/* Three lines that animate into X */}
                <span style={{
                  display: "block", width: 22, height: 2,
                  background: GOLD, borderRadius: 2,
                  transition: "all .25s ease",
                  transform: menuOpen ? "translateY(7px) rotate(45deg)" : "none",
                }} />
                <span style={{
                  display: "block", width: 22, height: 2,
                  background: GOLD, borderRadius: 2,
                  transition: "all .25s ease",
                  opacity: menuOpen ? 0 : 1,
                }} />
                <span style={{
                  display: "block", width: 22, height: 2,
                  background: GOLD, borderRadius: 2,
                  transition: "all .25s ease",
                  transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : "none",
                }} />
              </button>
            </div>
          )}
        </div>

        {/* Mobile dropdown menu */}
        {isMobile && (
          <div
            onClick={e => e.stopPropagation()}
            style={{
              position: "absolute", top: 64,
              left: 0, right: 0,
              background: "rgba(13,27,42,.98)",
              borderBottom: "1px solid rgba(201,168,76,.18)",
              overflow: "hidden",
              maxHeight: menuOpen ? 300 : 0,
              transition: "max-height .35s cubic-bezier(.4,0,.2,1)",
              direction: dir,
            }}
          >
            <div style={{ padding: "12px 0 20px", fontFamily: font }}>
              {navItems.map(({ pg, label }) => (
                <div
                  key={pg}
                  onClick={() => navigate(pg)}
                  style={{
                    padding: "14px 24px",
                    color: page === pg ? GOLD : "rgba(255,255,255,.75)",
                    fontSize: 15,
                    fontWeight: page === pg ? 700 : 400,
                    cursor: "pointer",
                    borderInlineStart: page === pg ? `3px solid ${GOLD}` : "3px solid transparent",
                    background: page === pg ? "rgba(201,168,76,.06)" : "transparent",
                    transition: "all .2s",
                  }}
                >
                  {label}
                </div>
              ))}

              {/* Divider */}
              <div style={{ height: 1, background: "rgba(201,168,76,.12)", margin: "8px 24px" }} />

              {/* Contact info in menu */}
              <div style={{ padding: "10px 24px", color: "rgba(255,255,255,.35)", fontSize: 12 }}>
                📞 +966 11 234 5678
              </div>
              <div style={{ padding: "4px 24px 10px", color: "rgba(255,255,255,.35)", fontSize: 12 }}>
                ✉️ info@kingdom-realty.sa
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}