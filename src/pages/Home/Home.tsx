import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Globe2,
  Menu,
  Users,
  X,
} from "lucide-react";

import "./Home.css";

const publicAsset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const languages = [
  { code: "EN", name: "English", flag: "🇬🇧" },
  { code: "PT", name: "Português", flag: "🇧🇷" },
  { code: "ES", name: "Español", flag: "🇪🇸" },
  { code: "FR", name: "Français", flag: "🇫🇷" },
  { code: "DE", name: "Deutsch", flag: "🇩🇪" },
  { code: "IT", name: "Italiano", flag: "🇮🇹" },
  { code: "EL", name: "Ελληνικά", flag: "🇬🇷" },
  { code: "ZH", name: "简体中文", flag: "🇨🇳" },
  { code: "AR", name: "العربية", flag: "🇸🇦" },
  { code: "RU", name: "Русский", flag: "🇷🇺" },
];

export default function Home() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const { t, i18n } = useTranslation();
  const currentLanguageCode = (i18n.resolvedLanguage || i18n.language || "en")
    .split("-")[0]
    .toUpperCase();
  const language = languages.find((item) => item.code === currentLanguageCode) || languages[0];

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".elara-reveal");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const today = new Date().toLocaleDateString("en-CA");

  const handleBooking = () => {
    if (!checkIn || !checkOut) {
      alert(t("booking.validationDates", { defaultValue: "Please select your check-in and check-out dates." }));
      return;
    }

    if (checkOut <= checkIn) {
      alert(t("booking.validationCheckout", { defaultValue: "Check-out must be after check-in." }));
      return;
    }

    const params = new URLSearchParams({ checkIn, checkOut, guests });
    navigate({ pathname: "/rooms", search: params.toString() });
  };

  return (
    <main className="elara-home">
      {/* HEADER */}
      <header className={`elara-header ${scrolled ? "is-scrolled" : ""}`}>
        <a href="#home" className="header-brand">
          ELARA
          <span>MEDITERRANEAN HOTEL & RESORT</span>
        </a>

        <nav className={`header-nav ${mobileMenu ? "nav-open" : ""}`}>
          <a href="#hotel" onClick={() => setMobileMenu(false)}>
            {t("nav.hotel", { defaultValue: "THE HOTEL" })}
          </a>
          <Link to="/rooms" onClick={() => setMobileMenu(false)}>
            {t("nav.rooms", { defaultValue: "ROOMS & SUITES" })}
          </Link>
          <a href="#gastronomy" onClick={() => setMobileMenu(false)}>
            {t("nav.gastronomy", { defaultValue: "GASTRONOMY" })}
          </a>
          <a href="#experiences" onClick={() => setMobileMenu(false)}>
            {t("nav.experiences", { defaultValue: "EXPERIENCES" })}
          </a>
        </nav>

        <div className="header-actions">
          <div className="language-wrapper">
            <button
              className="language-button"
              onClick={() => setLanguageOpen(!languageOpen)}
              aria-expanded={languageOpen}
              aria-label={t("language.choose", { defaultValue: "Choose language" })}
            >
              <Globe2 size={15} />
              {language.code}
              <ChevronDown size={13} />
            </button>

            {languageOpen && (
              <div className="language-dropdown">
                {languages.map((item) => (
                  <button
                    key={item.code}
                    className={language.code === item.code ? "selected" : ""}
                    aria-pressed={language.code === item.code}
                    onClick={() => {
                      void i18n.changeLanguage(item.code.toLowerCase());
                      setLanguageOpen(false);
                    }}
                  >
                    <span>{item.flag}</span>
                    {item.name}
                    <small>{item.code}</small>
                  </button>
                ))}
              </div>
            )}
          </div>

          <a href="#booking" className="header-book">
            {t("nav.book", { defaultValue: "BOOK YOUR STAY" })}
            <ArrowRight size={14} />
          </a>
        </div>

        <button
          className="mobile-menu-button"
          onClick={() => setMobileMenu(!mobileMenu)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenu}
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <img
          className="hero-image"
          src={publicAsset("images/elara-hero.png")}
          alt="ELARA luxury Mediterranean resort with infinity pool overlooking the sea at sunset"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="hero-overline">{t("home.eyebrow", { defaultValue: "A PRIVATE WORLD BY THE AEGEAN" })}</span>
          <h1>
            {t("home.titleLine1", { defaultValue: "Escape into" })}
            <br />
            <em>{t("home.titleLine2", { defaultValue: "the extraordinary." })}</em>
          </h1>
          <p>
            {t("home.descriptionLine1", { defaultValue: "Discover a place where time slows down" })}
            <br className="desktop-break" />
            {t("home.descriptionLine2", { defaultValue: "and every moment becomes unforgettable." })}
          </p>
          <a href="#hotel" className="hero-discover">
            <span>{t("home.discover", { defaultValue: "DISCOVER ELARA" })}</span>
            <ArrowRight size={16} />
          </a>
        </div>
        <div className="hero-location">
          <span className="location-dot" />
          {t("home.location", { defaultValue: "MEDITERRANEAN SEA" })}
        </div>
        <a href="#hotel" className="hero-scroll">
          <span>{t("home.scroll", { defaultValue: "SCROLL TO EXPLORE" })}</span>
          <ArrowDown size={15} />
        </a>
        <div className="hero-index">
          <span>01</span>
          <span className="index-line" />
          <span>04</span>
        </div>
      </section>

      {/* BOOKING */}
      <section className="booking-section" id="booking">
        <div className="booking-heading">
          <span>{t("booking.eyebrow", { defaultValue: "YOUR STAY, YOUR WAY" })}</span>
          <h2>{t("booking.title", { defaultValue: "Begin your journey" })}</h2>
        </div>

        <form
          className="booking-bar"
          onSubmit={(event) => {
            event.preventDefault();
            handleBooking();
          }}
        >
          <label className="booking-field">
            <span>
              <CalendarDays size={15} />
              {t("booking.checkIn", { defaultValue: "CHECK-IN" })}
            </span>
            <input
              type="date"
              min={today}
              value={checkIn}
              onChange={(event) => {
                const value = event.target.value;
                setCheckIn(value);
                if (checkOut && value >= checkOut) setCheckOut("");
              }}
              required
            />
          </label>

          <label className="booking-field">
            <span>
              <CalendarDays size={15} />
              {t("booking.checkOut", { defaultValue: "CHECK-OUT" })}
            </span>
            <input
              type="date"
              min={checkIn || today}
              value={checkOut}
              onChange={(event) => setCheckOut(event.target.value)}
              required
            />
          </label>

          <label className="booking-field guests-field">
            <span>
              <Users size={15} />
              {t("booking.guests", { defaultValue: "GUESTS" })}
            </span>
            <select value={guests} onChange={(event) => setGuests(event.target.value)}>
              <option value="1">{t("booking.guestOption", { count: 1, defaultValue: "1 Guest" })}</option>
              <option value="2">{t("booking.guestOption_plural", { count: 2, defaultValue: "2 Guests" })}</option>
              <option value="3">{t("booking.guestOption_plural", { count: 3, defaultValue: "3 Guests" })}</option>
              <option value="4">{t("booking.guestOption_plural", { count: 4, defaultValue: "4 Guests" })}</option>
              <option value="5">{t("booking.guestOption_plural", { count: 5, defaultValue: "5 Guests" })}</option>
              <option value="6">{t("booking.guestOption_plural", { count: 6, defaultValue: "6 Guests" })}</option>
            </select>
          </label>

          <button type="submit" className="booking-submit">
            {t("booking.checkAvailability", { defaultValue: "CHECK AVAILABILITY" })}
            <ArrowRight size={16} />
          </button>
        </form>

        <p className="booking-note">
          {t("booking.note", { defaultValue: "A more personal way to experience the Mediterranean." })}
        </p>
      </section>

      {/* THE ELARA EXPERIENCE */}
      <section className="experience-section" id="hotel">
        <div className="experience-container">
          <div className="experience-image-wrapper elara-reveal">
            <img
              src={publicAsset("images/elara-experience.png")}
              alt="ELARA Mediterranean resort, infinity pool and white architecture"
              className="experience-image"
              loading="lazy"
            />
            <div className="experience-image-caption">
              <span>{t("experience.imageCaption", { defaultValue: "01 / THE ART OF LIVING" })}</span>
              <span>{t("experience.collection", { defaultValue: "ELARA COLLECTION" })}</span>
            </div>
          </div>

          <div className="experience-content">
            <div className="elara-reveal">
              <span className="experience-overline">{t("experience.eyebrow", { defaultValue: "A PLACE BEYOND EXPECTATIONS" })}</span>
            </div>
            <div className="elara-reveal" style={{ transitionDelay: "150ms" }}>
              <h2>
                {t("experience.titleLine1", { defaultValue: "The beauty of" })}
                <br />
                <em>{t("experience.titleLine2", { defaultValue: "slowing down." })}</em>
              </h2>
            </div>
            <div className="elara-reveal" style={{ transitionDelay: "250ms" }}>
              <div className="experience-divider" />
            </div>
            <div className="elara-reveal" style={{ transitionDelay: "350ms" }}>
              <p>
                {t("experience.description", { defaultValue: "Discover a sanctuary where Mediterranean architecture meets thoughtful hospitality. Every detail is designed to create moments that stay with you long after your journey ends." })}
              </p>
            </div>
            <div className="elara-reveal" style={{ transitionDelay: "450ms" }}>
              <a href="#architecture" className="experience-link">
                <span>{t("experience.discoverPhilosophy", { defaultValue: "DISCOVER OUR PHILOSOPHY" })}</span>
                <ArrowRight size={17} />
              </a>
            </div>
            <div className="elara-reveal" style={{ transitionDelay: "550ms" }}>
              <span className="experience-signature">
                {t("brand.signature", { defaultValue: "ELARA — MEDITERRANEAN HOTEL & RESORT" })}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ARCHITECTURE */}
      <section className="architecture-section" id="architecture">
        <div className="architecture-heading elara-reveal">
          <span>{t("architecture.eyebrow", { defaultValue: "INSPIRED BY THE MEDITERRANEAN" })}</span>
          <h2>
            {t("architecture.titleLine1", { defaultValue: "Architecture that" })}
            <br />
            <em>{t("architecture.titleLine2", { defaultValue: "belongs to nature." })}</em>
          </h2>
          <p>
            {t("architecture.description", { defaultValue: "Organic forms, natural materials and timeless Mediterranean elegance come together in every space." })}
          </p>
        </div>

        <div className="architecture-image-wrapper elara-reveal">
          <img
            src={publicAsset("images/elara-architecture.png")}
            alt="ELARA architecture with elegant white arches and Mediterranean sea view"
            className="architecture-image"
            loading="lazy"
          />
          <div className="architecture-image-label">
            <span>{t("architecture.label", { defaultValue: "ELARA ARCHITECTURE" })}</span>
            <span>{t("architecture.caption", { defaultValue: "TIMELESS BY DESIGN" })}</span>
          </div>
        </div>
      </section>

      {/* FUTURE SECTIONS */}
      <div id="gastronomy" />
      <div id="experiences" />
    </main>
  );
}
