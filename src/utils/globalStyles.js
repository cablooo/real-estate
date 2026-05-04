export function injectGlobalStyles() {
  if (document.getElementById("kr-gs")) return;

  const s = document.createElement("style");
  s.id = "kr-gs";
  s.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&family=Tajawal:wght@300;400;500;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }

    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: #F8F4EE; }
    ::-webkit-scrollbar-thumb { background: #C9A84C; border-radius: 3px; }

    .kr-lift {
      transition: transform .3s cubic-bezier(.34,1.56,.64,1), box-shadow .3s ease;
      cursor: pointer;
    }
    .kr-lift:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(13,27,42,.15) !important; }

    .kr-btn { transition: all .2s ease; cursor: pointer; }
    .kr-btn:hover { opacity: .88; transform: translateY(-1px); }

    .kr-nav { transition: color .2s ease; cursor: pointer; }
    .kr-nav:hover { color: #C9A84C !important; }

    .kr-cat { transition: all .2s ease; cursor: pointer; white-space: nowrap; }
    .kr-cat:hover { background: #C9A84C !important; color: #fff !important; border-color: #C9A84C !important; }

    .kr-feat { transition: background .15s ease; cursor: default; }
    .kr-feat:hover { background: #FFF8E7 !important; }

    .kr-sidebar-item { transition: all .15s ease; cursor: pointer; }
    .kr-sidebar-item:hover { background: #FFF8E7 !important; }

    @keyframes krFadeUp {
      from { opacity: 0; transform: translateY(18px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes krSpin {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    @keyframes krPulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(37,211,102,.5); }
      70%       { box-shadow: 0 0 0 10px rgba(37,211,102,0); }
    }

    .kr-fade { animation: krFadeUp .45s ease both; }
    .krd1 { animation-delay: .07s; }
    .krd2 { animation-delay: .14s; }
    .krd3 { animation-delay: .21s; }
    .krd4 { animation-delay: .28s; }
    .krd5 { animation-delay: .35s; }

    .kr-pulse { animation: krPulse 2s ease-in-out infinite; }
    .kr-spin  { animation: krSpin  1s linear     infinite; }

    /* Leaflet overrides */
    .leaflet-popup-content-wrapper {
      border-radius: 14px !important;
      box-shadow: 0 8px 30px rgba(0,0,0,.15) !important;
    }
    .leaflet-popup-content { margin: 14px 16px !important; }
    .leaflet-container { font-family: Cairo, sans-serif !important; }

    input:focus, select:focus { outline: none; }
    a { text-decoration: none; }

    /* Geometric Arabic-pattern background */
    .kr-pattern {
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='52' height='52' viewBox='0 0 52 52'%3E%3Cpath d='M26 0l6.5 6.5-6.5 6.5-6.5-6.5L26 0zm0 39l6.5 6.5-6.5 6.5-6.5-6.5L26 39zM0 26l6.5-6.5 6.5 6.5-6.5 6.5L0 26zm39 0l6.5-6.5 6.5 6.5-6.5 6.5L39 26z' fill='%23C9A84C' fill-opacity='0.07'/%3E%3C/svg%3E");
    }

    /* ── Mobile Responsiveness ── */

    /* Detail page: stack columns on mobile */
    @media (max-width: 768px) {
      .kr-detail-grid {
        grid-template-columns: 1fr !important;
      }
      /* Contact sidebar not sticky on mobile */
      .kr-contact-sticky {
        position: static !important;
      }
    }

    /* Map page: hide sidebar on mobile, show as bottom sheet */
    @media (max-width: 640px) {
      .kr-map-sidebar {
        display: none !important;
      }
      .kr-map-container {
        height: calc(100vh - 180px) !important;
      }
    }

    /* Filter bar: allow horizontal scroll on mobile */
    @media (max-width: 640px) {
      .kr-filter-row {
        flex-wrap: nowrap !important;
        overflow-x: auto !important;
        scrollbar-width: none;
      }
      .kr-filter-row::-webkit-scrollbar { display: none; }
    }

    /* Hero: smaller padding on mobile */
    @media (max-width: 640px) {
      .kr-hero {
        padding: 48px 16px 40px !important;
      }
      .kr-hero h1 {
        font-size: 28px !important;
      }
      .kr-stats-row {
        gap: 20px !important;
      }
    }

    /* Property grid: single column on small screens */
    @media (max-width: 480px) {
      .kr-prop-grid {
        grid-template-columns: 1fr !important;
      }
    }

    /* Footer: single column on mobile */
    @media (max-width: 640px) {
      .kr-footer-grid {
        grid-template-columns: 1fr !important;
        gap: 28px !important;
      }
    }

    /* Touch devices: remove hover lift to avoid sticky states */
    @media (hover: none) {
      .kr-lift:hover {
        transform: none !important;
        box-shadow: 0 4px 24px rgba(13,27,42,.07) !important;
      }
    }
  `;
  document.head.appendChild(s);
}