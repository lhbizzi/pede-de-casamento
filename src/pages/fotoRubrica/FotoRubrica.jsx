import { useEffect, useRef, useState } from "react";
import "./FotoRubrica.css";
import fotoRubrica from "../../assets/fotoRubrica.jpeg";
import Rubrica from "../../components/Rubrica";

const DESKTOP_BREAKPOINT = 768;
const FIXED_NAVBAR_OFFSET = 68;
const MIN_SCROLL_DURATION_MS = 1100;
const MAX_SCROLL_DURATION_MS = 2200;

function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function startSmoothScroll(targetTop) {
  const startY = window.scrollY;
  const distance = targetTop - startY;
  if (Math.abs(distance) < 2) return null;

  const duration = Math.min(
    MAX_SCROLL_DURATION_MS,
    Math.max(MIN_SCROLL_DURATION_MS, Math.abs(distance) * 0.55)
  );

  const htmlEl = document.documentElement;
  const bodyEl = document.body;
  const prevHtmlScrollBehavior = htmlEl.style.scrollBehavior;
  const prevBodyScrollBehavior = bodyEl.style.scrollBehavior;
  htmlEl.style.scrollBehavior = "auto";
  bodyEl.style.scrollBehavior = "auto";

  let rafId = null;
  let startTime = null;
  let stopped = false;

  const stop = () => {
    if (stopped) return;
    stopped = true;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    htmlEl.style.scrollBehavior = prevHtmlScrollBehavior;
    bodyEl.style.scrollBehavior = prevBodyScrollBehavior;
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
  };

  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });

  const step = (currentTime) => {
    if (stopped) return;
    if (startTime === null) {
      startTime = currentTime;
    }
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutQuad(progress);

    window.scrollTo({
      top: startY + distance * eased,
      behavior: "instant",
    });

    if (progress < 1) {
      rafId = requestAnimationFrame(step);
    } else {
      stop();
    }
  };

  rafId = requestAnimationFrame(step);
  return stop;
}

export default function FotoRubrica() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSubOpen, setMobileSubOpen] = useState(false);
  const [isOutsideHero, setIsOutsideHero] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const heroRef = useRef(null);
  const scrollAnimRef = useRef(null);

  const menuItems = [
    { label: "Home", href: "#home" },
    { label: "O Casal", href: "#casal" },
    {
      label: "Cerimônia",
      href: "#cerimonia",
      subItems: [
        { label: "Local", href: "#local" },
        { label: "Dress Code", href: "#dresscode" },
      ],
    },
    { label: "Lista de Presentes", href: "#presentes" },
  ];

  useEffect(() => {
    const checkHeroPosition = () => {
      const heroEl = heroRef.current;
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      setIsOutsideHero(rect.bottom <= FIXED_NAVBAR_OFFSET);
    };

    checkHeroPosition();
    window.addEventListener("scroll", checkHeroPosition, { passive: true });
    window.addEventListener("resize", checkHeroPosition);

    return () => {
      window.removeEventListener("scroll", checkHeroPosition);
      window.removeEventListener("resize", checkHeroPosition);
      if (scrollAnimRef.current) {
        scrollAnimRef.current();
        scrollAnimRef.current = null;
      }
    };
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setActiveHref(href);
    setMenuOpen(false);
    setMobileSubOpen(false);

    const targetEl = document.querySelector(href);
    if (!targetEl) return;

    const isDesktop = window.innerWidth > DESKTOP_BREAKPOINT;
    const offset = href === "#home" ? 0 : isDesktop ? FIXED_NAVBAR_OFFSET : 0;
    const targetTop = Math.max(
      0,
      targetEl.getBoundingClientRect().top + window.scrollY - offset
    );

    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", href);
    }

    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      window.scrollTo(0, targetTop);
      return;
    }

    if (scrollAnimRef.current) {
      scrollAnimRef.current();
      scrollAnimRef.current = null;
    }

    scrollAnimRef.current = startSmoothScroll(targetTop);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    if (menuOpen) {
      setMobileSubOpen(false);
    }
  };

  return (
    <div id="home" ref={heroRef} className="hero-container">
      {/* Background Image Container */}
      <div
        className="hero-bg"
        style={{ backgroundImage: `url(${fotoRubrica})` }}
      />

      {/* Dark tint and gradient overlay */}
      <div className="hero-overlay" />

      {/* Header Navigation */}
      <header className={`hero-header ${isOutsideHero ? "is-scrolled" : ""}`}>
        <nav className="desktop-nav">
          {menuItems.map((item, idx) => {
            if (item.subItems) {
              const isParentActive =
                activeHref === item.href ||
                item.subItems.some((sub) => sub.href === activeHref);
              return (
                <div key={idx} className="nav-item-dropdown">
                  <a
                    href={item.href}
                    className={`nav-link dropdown-toggle ${
                      isParentActive ? "active" : ""
                    }`}
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    {item.label}
                    <svg
                      className="chevron-icon"
                      width="8"
                      height="5"
                      viewBox="0 0 8 5"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M1 1L4 4L7 1"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                  <div className="dropdown-menu">
                    {item.subItems.map((sub, sIdx) => (
                      <a
                        key={sIdx}
                        href={sub.href}
                        className={`dropdown-link ${
                          activeHref === sub.href ? "active" : ""
                        }`}
                        onClick={(e) => handleNavClick(e, sub.href)}
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <a
                key={idx}
                href={item.href}
                className={`nav-link ${activeHref === item.href ? "active" : ""}`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          className={`hamburger-btn ${menuOpen ? "open" : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className="hamburger-line line-1"></span>
          <span className="hamburger-line line-2"></span>
          <span className="hamburger-line line-3"></span>
        </button>

        {/* Mobile Menu Drawer Overlay */}
        <div className={`mobile-drawer ${menuOpen ? "open" : ""}`}>
          {menuItems.map((item, idx) => {
            if (item.subItems) {
              return (
                <div key={idx} className="mobile-dropdown-container">
                  <button
                    className="mobile-nav-link mobile-dropdown-toggle"
                    onClick={() => setMobileSubOpen(!mobileSubOpen)}
                  >
                    {item.label}
                    <svg
                      className={`mobile-chevron ${mobileSubOpen ? "open" : ""}`}
                      width="12"
                      height="8"
                      viewBox="0 0 12 8"
                      fill="none"
                    >
                      <path
                        d="M1 1.5L6 6.5L11 1.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <div
                    className={`mobile-sub-menu ${mobileSubOpen ? "open" : ""}`}
                  >
                    <a
                      href={item.href}
                      className="mobile-sub-link"
                      onClick={(e) => handleNavClick(e, item.href)}
                    >
                      Detalhes da Cerimônia
                    </a>
                    {item.subItems.map((sub, sIdx) => (
                      <a
                        key={sIdx}
                        href={sub.href}
                        className="mobile-sub-link"
                        onClick={(e) => handleNavClick(e, sub.href)}
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <a
                key={idx}
                href={item.href}
                className="mobile-nav-link"
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </header>

      {/* Centered Monogram & Names */}
      <main className="hero-content">
        <Rubrica />
        <h1 className="couple-names">Maria Vitória e Frederico</h1>{" "}
        <p
          className="wedding-date"
          style={{
            backgroundColor: "#c4bfac",
            color: "#6a6b4b",
            padding: "10px 24px",
            borderRadius: "50px",
            fontWeight: "500",
            display: "inline-block",
            letterSpacing: "0.2em",
          }}
        >
          17 | 04 | 2027
        </p>
      </main>
      {/* Footer with a subtle scroll indicator */}
      <footer className="hero-footer">
        <div className="scroll-indicator">
          <span className="scroll-dot"></span>
        </div>
      </footer>
    </div>
  );
}
