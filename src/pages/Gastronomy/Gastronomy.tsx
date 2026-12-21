import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Menu,
  Utensils,
  Wine,
  Coffee,
  X,
  ChevronRight,
} from "lucide-react";

import "./Gastronomy.css";

type MenuItem = {
  name: string;
  description: string;
  image: string;
};

type MenuSection = {
  category: string;
  items: MenuItem[];
};

const experiences = [
  {
    id: "restaurant",
    number: "01",
    eyebrow: "SIGNATURE RESTAURANT",
    title: "The Restaurant",
    subtitle: "A celebration of flavour.",
    description:
      "A thoughtful dining experience inspired by the rhythm of the Mediterranean. Seasonal ingredients, considered techniques and a relaxed sense of occasion come together around the table.",
    image: "/images/restaurant.jpg",
    detail: "Seasonal cuisine · À la carte",
    hours: "Dinner · 19:00 – 22:30",
    icon: Utensils,
  },
  {
    id: "terrace",
    number: "02",
    eyebrow: "OPEN-AIR DINING",
    title: "The Terrace",
    subtitle: "Evenings beneath the sky.",
    description:
      "Settle into the open air for long lunches and unhurried evenings. The terrace pairs beautiful views with a menu designed for sharing and savouring every moment.",
    image: "/images/terrace.jpg",
    detail: "Outdoor dining · Sharing plates",
    hours: "Lunch & dinner · 12:00 – 22:00",
    icon: Wine,
  },
  {
    id: "bar",
    number: "03",
    eyebrow: "COCKTAIL LOUNGE",
    title: "The Bar",
    subtitle: "A little art in every glass.",
    description:
      "From timeless favourites to signature creations, the bar is a welcoming place to meet, pause and enjoy carefully crafted drinks in an intimate atmosphere.",
    image: "/images/bar.jpg",
    detail: "Signature cocktails · Light bites",
    hours: "Daily · 17:00 – 00:00",
    icon: Wine,
  },
  {
    id: "breakfast",
    number: "04",
    eyebrow: "A GENTLE BEGINNING",
    title: "Breakfast",
    subtitle: "Wake up to something wonderful.",
    description:
      "Begin the day with a generous selection of fresh fruit, artisan breads, pastries and thoughtfully prepared favourites, served at an easy Mediterranean pace.",
    image: "/images/breakfast.jpg",
    detail: "Breakfast buffet · Fresh selections",
    hours: "Daily · 07:00 – 10:30",
    icon: Coffee,
  },
];

const menuCatalog: Record<string, {
  title: string;
  subtitle: string;
  note: string;
  sections: MenuSection[];
}> = {
  restaurant: {
    title: "The Restaurant",
    subtitle: "A celebration of Mediterranean flavours",
    note: "SIGNATURE DINING EXPERIENCE",
    sections: [
      {
        category: "STARTERS",
        items: [
          {
            name: "Burrata & Heirloom Tomatoes",
            description:
              "Creamy burrata, ripe tomatoes, fresh basil and extra virgin olive oil.",
            image: "/images/burrata.jpg",
          },
          {
            name: "Mediterranean Octopus",
            description:
              "Grilled octopus, lemon, aromatic herbs and smoked paprika.",
            image: "/images/octopus.jpg",
          },
          {
            name: "Wild Mushroom Soup",
            description:
              "Seasonal mushrooms, fresh thyme and toasted sourdough.",
            image: "/images/mushroom-soup.jpg",
          },
        ],
      },
      {
        category: "MAIN COURSES",
        items: [
          {
            name: "Sea Bass Fillet",
            description:
              "Fresh sea bass, seasonal vegetables and delicate lemon butter.",
            image: "/images/sea-bass.jpg",
          },
          {
            name: "Lobster Linguine",
            description:
              "Linguine, lobster, cherry tomatoes and fresh Mediterranean herbs.",
            image: "/images/lobster-linguine.jpg",
          },
          {
            name: "Herb-Crusted Lamb",
            description:
              "Tender lamb, rosemary jus and golden roasted potatoes.",
            image: "/images/lamb.jpg",
          },
        ],
      },
      {
        category: "DESSERTS",
        items: [
          {
            name: "Vanilla Panna Cotta",
            description:
              "Silky vanilla cream, berries and seasonal fruit.",
            image: "/images/panna-cotta.jpg",
          },
          {
            name: "Chocolate Fondant",
            description:
              "Warm chocolate cake with a soft centre.",
            image: "/images/chocolate-fondant.jpg",
          },
          {
            name: "Lemon Tart",
            description:
              "Delicate citrus cream, crisp pastry and fresh berries.",
            image: "/images/lemon-tart.jpg",
          },
        ],
      },
    ],
  },

  terrace: {
    title: "The Terrace",
    subtitle: "Relaxed dining under the Mediterranean sky",
    note: "OUTDOOR DINING EXPERIENCE",
    sections: [
      {
        category: "TO SHARE",
        items: [
          {
            name: "Mediterranean Mezze",
            description:
              "Hummus, olives, warm pita bread and seasonal dips.",
            image: "/images/mezze.jpg",
          },
          {
            name: "Cheese & Charcuterie",
            description:
              "Artisan cheeses, fresh fruits and carefully selected accompaniments.",
            image: "/images/cheese-board.jpg",
          },
          {
            name: "Bruschetta Selection",
            description:
              "Toasted bread, tomatoes, basil and Mediterranean olive oil.",
            image: "/images/bruschetta.jpg",
          },
        ],
      },
      {
        category: "LIGHT BITES",
        items: [
          {
            name: "Grilled Prawn Skewers",
            description:
              "Fresh prawns, lemon and Mediterranean herbs.",
            image: "/images/prawn-skewers.jpg",
          },
          {
            name: "Burrata Salad",
            description:
              "Burrata, tomatoes, basil and extra virgin olive oil.",
            image: "/images/burrata-salad.jpg",
          },
        ],
      },
      {
        category: "FROM THE GRILL",
        items: [
          {
            name: "Grilled Sea Bass",
            description:
              "Fresh fish, seasonal vegetables and citrus dressing.",
            image: "/images/grilled-sea-bass.jpg",
          },
          {
            name: "Mediterranean Chicken",
            description:
              "Grilled chicken, aromatic herbs and roasted vegetables.",
            image: "/images/chicken.jpg",
          },
        ],
      },
    ],
  },

  bar: {
    title: "The Bar",
    subtitle: "A little art in every glass",
    note: "SIGNATURE DRINKS & COCKTAILS",
    sections: [
      {
        category: "SIGNATURE COCKTAILS",
        items: [
          {
            name: "ELARA Sunset",
            description:
              "A refreshing signature creation with citrus and floral notes.",
            image: "/images/green-juice.jpg",
          },
          {
            name: "Mediterranean Spritz",
            description:
              "A sparkling aperitif with orange and aromatic herbs.",
            image: "/images/lemonade.jpg",
          },
          {
            name: "Golden Hour",
            description:
              "A balanced cocktail with tropical and citrus notes.",
            image: "/images/golden-hour.jpg",
          },
        ],
      },
      {
        category: "CLASSIC COCKTAILS",
        items: [
          {
            name: "Espresso Martini",
            description:
              "Coffee, vodka and a smooth velvety finish.",
            image: "/images/espresso-martini.jpg",
          },
          {
            name: "Negroni",
            description:
              "A timeless blend of bitter, aromatic and citrus notes.",
            image: "/images/negroni.jpg",
          },
          {
            name: "Classic Mojito",
            description:
              "Fresh mint, lime and a refreshing finish.",
            image: "/images/mojito.jpg",
          },
        ],
      },
      {
        category: "NON-ALCOHOLIC",
        items: [
          {
            name: "Mediterranean Lemonade",
            description:
              "Fresh lemon, mint and sparkling water.",
            image: "/images/lemonade.jpg",
          },
          {
            name: "Tropical Elara",
            description:
              "A refreshing blend of pineapple and passion fruit.",
            image: "/images/tropical.jpg",
          },
          {
            name: "Berry Cooler",
            description:
              "Fresh berries, citrus and sparkling water.",
            image: "/images/berry-cooler.jpg",
          },
        ],
      },
      {
        category: "COFFEE & HOT DRINKS",
        items: [
          {
            name: "Cappuccino",
            description:
              "Espresso with steamed milk and delicate foam.",
            image: "/images/cappuccino.jpg",
          },
          {
            name: "Classic Espresso",
            description:
              "Freshly prepared aromatic espresso.",
            image: "/images/espresso.jpg",
          },
        ],
      },
    ],
  },

  breakfast: {
    title: "Breakfast",
    subtitle: "A beautiful beginning to your day",
    note: "A SLOW MEDITERRANEAN MORNING",
    sections: [
      {
        category: "BAKERY & PASTRIES",
        items: [
          {
            name: "Freshly Baked Croissants",
            description:
              "Golden butter croissants, pastries and artisan breads.",
            image: "/images/croissants.jpg",
          },
          {
            name: "Homemade Pancakes",
            description:
              "Fluffy pancakes with berries and natural honey.",
            image: "/images/pancakes.jpg",
          },
          {
            name: "Pain au Chocolat",
            description:
              "Flaky pastry filled with rich chocolate.",
            image: "/images/pain-au-chocolat.jpg",
          },
        ],
      },
      {
        category: "FRESH & HEALTHY",
        items: [
          {
            name: "Seasonal Fruit Selection",
            description:
              "Freshly cut seasonal fruits and berries.",
            image: "/images/fruit.jpg",
          },
          {
            name: "Greek Yogurt Bowl",
            description:
              "Greek yogurt, granola, honey and fresh fruit.",
            image: "/images/yogurt.jpg",
          },
          {
            name: "Avocado Toast",
            description:
              "Sourdough toast, avocado and fresh herbs.",
            image: "/images/avocado-toast.jpg",
          },
        ],
      },
      {
        category: "HOT BREAKFAST",
        items: [
          {
            name: "Farmhouse Eggs",
            description:
              "Fresh eggs prepared to your preference.",
            image: "/images/eggs.jpg",
          },
          {
            name: "Mediterranean Omelette",
            description:
              "Eggs, tomatoes, herbs and creamy feta cheese.",
            image: "/images/omelette.jpg",
          },
        ],
      },
      {
        category: "JUICES & BEVERAGES",
        items: [
          {
            name: "Fresh Orange Juice",
            description:
              "Freshly squeezed orange juice.",
            image: "/images/orange-juice.jpg",
          },
          {
            name: "Coffee Selection",
            description:
              "Espresso, cappuccino and freshly brewed coffee.",
            image: "/images/coffee.jpg",
          },
          {
            name: "Fresh Green Juice",
            description:
              "A refreshing blend of apple, cucumber and mint.",
            image: "/images/green-juice.jpg",
          },
          {
            name: "Selection of Teas",
            description:
              "A carefully selected range of aromatic teas.",
            image: "/images/tea.jpg",
          },
        ],
      },
    ],
  },
};

function Gastronomy() {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const selectedMenu = activeMenu
    ? menuCatalog[activeMenu]
    : null;

  useEffect(() => {
    if (!activeMenu) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [activeMenu]);

  return (
    <main className="gastronomy-page">

      {/* HEADER */}
      <header className="gastro-header">

        <Link
          to="/"
          className="gastro-brand"
          aria-label={t("gastronomy.accessibility.home")}
        >
          <span className="gastro-brand-mark">E</span>
          <span>ELARA</span>
        </Link>

        <nav
          className={`gastro-nav ${
            menuOpen ? "gastro-nav-open" : ""
          }`}
          aria-label={t("gastronomy.accessibility.navigation")}
        >
          <Link to="/" onClick={() => setMenuOpen(false)}>
            {t("nav.hotel")}
          </Link>

          <Link to="/rooms" onClick={() => setMenuOpen(false)}>
            {t("nav.rooms")}
          </Link>

          <Link
            to="/gastronomy"
            className="is-active"
            onClick={() => setMenuOpen(false)}
          >
            {t("nav.gastronomy")}
          </Link>

          <Link
            to="/experiences"
            onClick={() => setMenuOpen(false)}
          >
            {t("nav.experiences")}
          </Link>
        </nav>

        <Link to="/#booking" className="gastro-book-link">
          {t("nav.book")}
          <ArrowUpRight size={14} />
        </Link>

        <button
          className="gastro-menu-toggle"
          type="button"
          aria-label={menuOpen ? t("gastronomy.accessibility.closeNavigation") : t("gastronomy.accessibility.openNavigation")}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

      </header>

      {/* HERO */}
      <section className="gastro-hero">

        <div className="gastro-hero-overlay" />

        <div className="gastro-hero-copy">

          <span className="gastro-eyebrow">
            {t("gastronomy.hero.eyebrow")}
          </span>

          <h1>
            {t("gastronomy.hero.title")} <i>{t("gastronomy.hero.titleEmphasis")}</i>
          </h1>

          <p>{t("gastronomy.hero.description")}</p>

          <a
            href="#culinary-spaces"
            className="gastro-hero-link"
          >
            {t("gastronomy.hero.discover")}
            <ArrowDown size={15} />
          </a>

        </div>

        <span className="gastro-hero-note">
          ELARA / {t("nav.gastronomy")}
        </span>

      </section>

      {/* INTRODUCTION */}
      <section className="gastro-intro">

        <span className="gastro-eyebrow">
          {t("gastronomy.intro.eyebrow")}
        </span>

        <h2>
          {t("gastronomy.intro.title")}
          <br />
          <i>{t("gastronomy.intro.titleEmphasis")}</i>
        </h2>

        <p>{t("gastronomy.intro.description")}</p>

        <span className="gastro-intro-line" />

      </section>

      {/* GASTRONOMIC {t("nav.experiences")} */}
      <section
        className="gastro-experiences"
        id="culinary-spaces"
      >

        {experiences.map((item, index) => {
          const Icon = item.icon;

          return (
            <article
              className={`gastro-experience ${
                index % 2
                  ? "gastro-experience-reverse"
                  : ""
              }`}
              key={item.id}
              id={item.id}
            >

              <div className="gastro-image-wrap">

                <img
                  src={item.image}
                  alt={`${t(`gastronomy.experiences.${item.id}.title`, { defaultValue: item.title })} at ELARA`}
                  loading={index === 0 ? "eager" : "lazy"}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";

                    event.currentTarget.parentElement?.classList.add(
                      "gastro-image-missing"
                    );
                  }}
                />

                <span className="gastro-image-number">
                  {item.number} / 04
                </span>

              </div>

              <div className="gastro-experience-copy">

                <span className="gastro-eyebrow">
                  {t(`gastronomy.experiences.${item.id}.eyebrow`, { defaultValue: item.eyebrow })}
                </span>

                <h2>{t(`gastronomy.experiences.${item.id}.title`, { defaultValue: item.title })}</h2>

                <h3>{t(`gastronomy.experiences.${item.id}.subtitle`, { defaultValue: item.subtitle })}</h3>

                <p>{t(`gastronomy.experiences.${item.id}.description`, { defaultValue: item.description })}</p>

                <div className="gastro-meta">

                  <span>
                    <Icon size={15} />
                    {t(`gastronomy.experiences.${item.id}.detail`, { defaultValue: item.detail })}
                  </span>

                  <span>
                    <Clock3 size={15} />
                    {t(`gastronomy.experiences.${item.id}.hours`, { defaultValue: item.hours })}
                  </span>

                </div>

                <a
                  href="#gastro-contact"
                  className="gastro-text-link"
                >
                  {t("gastronomy.actions.enquire")}
                  <ArrowRight size={15} />
                </a>

                <button
                  type="button"
                  className="gastro-menu-button"
                  onClick={() => setActiveMenu(item.id)}
                >
                  {t("gastronomy.actions.viewMenu")}
                  <ArrowUpRight size={15} />
                </button>

              </div>

            </article>
          );
        })}

      </section>

      {/* GALLERY */}
      <section className="gastro-gallery">

        <div className="gastro-gallery-heading">

          <span className="gastro-eyebrow">
            {t("gastronomy.gallery.eyebrow")}
          </span>

          <h2>
            {t("gastronomy.gallery.title")} <i>{t("gastronomy.gallery.titleEmphasis")}</i>
          </h2>

        </div>

        <div className="gastro-gallery-grid">

          <div className="gastro-gallery-item gastro-gallery-tall">
            <img
              src="/images/gallery-dining.jpg"
              alt={t("gastronomy.accessibility.diningImage")}
              loading="lazy"
            />
          </div>

          <div className="gastro-gallery-item">
            <img
              src="/images/gallery-dish.jpg"
              alt={t("gastronomy.accessibility.dishImage")}
              loading="lazy"
            />
          </div>

          <div className="gastro-gallery-item">
            <img
              src="/images/gallery-table.jpg"
              alt={t("gastronomy.accessibility.tableImage")}
              loading="lazy"
            />
          </div>

        </div>

      </section>

      {/* CONTACT */}
      <section
        className="gastro-contact"
        id="gastro-contact"
      >

        <span className="gastro-eyebrow">
          {t("gastronomy.contact.eyebrow")}
        </span>

        <h2>
          {t("gastronomy.contact.title")} <i>{t("gastronomy.contact.titleEmphasis")}</i>
        </h2>

        <p>
          For dining enquiries and special occasions,
          our team will be delighted to help you plan
          your experience.
        </p>

        <a
          href="mailto:dining@elara.example"
          className="gastro-contact-button"
        >
          <CalendarDays size={16} />
          {t("gastronomy.contact.action")}
          <ArrowUpRight size={15} />
        </a>

        <span className="gastro-contact-note">
          <MapPin size={13} />
          {t("brand.signature")}
        </span>

      </section>

      {/* FOOTER */}
      <footer className="gastro-footer">

        <Link to="/" className="gastro-footer-brand">
          ELARA
        </Link>

        <span>
          MEDITERRANEAN HOTEL & RESORT
        </span>

        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="gastro-instagram"
        >
          IG
        </a>

        <span>
          © {new Date().getFullYear()} ELARA.
          {t("gastronomy.footer.rights")}
        </span>

      </footer>

      {/* INTERACTIVE MENU MODAL */}
      {selectedMenu && (
        <div
          className="gastro-menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={t("gastronomy.accessibility.menuFor", { name: selectedMenu.title })}
          onClick={() => setActiveMenu(null)}
        >

          <div
            className="gastro-menu-modal gastro-menu-opening"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              className="gastro-menu-close"
              type="button"
              onClick={() => setActiveMenu(null)}
              aria-label={t("gastronomy.accessibility.closeMenu")}
            >
              <X size={22} />
            </button>

            <div className="gastro-menu-heading gastro-menu-title-animation">

              <span className="gastro-eyebrow">
                ELARA · {t(`gastronomy.menus.${activeMenu}.note`, { defaultValue: selectedMenu.note })}
              </span>

              <h2>{t(`gastronomy.menus.${activeMenu}.title`, { defaultValue: selectedMenu.title })}</h2>

              <p>{t(`gastronomy.menus.${activeMenu}.subtitle`, { defaultValue: selectedMenu.subtitle })}</p>

              <span className="gastro-menu-divider" />

            </div>

            <div className="gastro-menu-content">

              {(() => {
                let dishSequence = 0;

                return selectedMenu.sections.map((section, sectionIndex) => (
                  <section
                    className="gastro-menu-section"
                    key={t(`gastronomy.menus.${activeMenu}.sections.${sectionIndex}.category`, { defaultValue: section.category })}
                    style={{
                      animationDelay: `${sectionIndex * 160}ms`,
                    }}
                  >

                    <h3>{t(`gastronomy.menus.${activeMenu}.sections.${sectionIndex}.category`, { defaultValue: section.category })}</h3>

                    <div className="gastro-menu-items gastro-menu-stagger">

                      {section.items.map((dish, dishIndex) => {
                        const currentDishIndex = dishSequence;
                        const itemDelay = dishSequence * 190;
                        dishSequence += 1;

                        return (
                      <article
                        className="gastro-menu-item"
                        key={`${activeMenu}-${sectionIndex}-${dishIndex}`}
                        style={{
                          animationDelay: `${itemDelay}ms`,
                          "--item-delay": `${itemDelay}ms`,
                        } as React.CSSProperties}
                      >

                        <div className="gastro-menu-item-image">

                          <img
                            src={dish.image}
                            alt={t(`gastronomy.menus.${activeMenu}.dishes.${currentDishIndex}.name`, { defaultValue: dish.name })}
                            loading="eager"
                            onError={(event) => {
                              event.currentTarget.style.display = "none";
                              event.currentTarget.parentElement?.classList.add(
                                "gastro-menu-item-no-image"
                              );
                            }}
                          />

                        </div>

                        <div className="gastro-menu-item-info">

                          <h4>{t(`gastronomy.menus.${activeMenu}.dishes.${currentDishIndex}.name`, { defaultValue: dish.name })}</h4>

                          <p>{t(`gastronomy.menus.${activeMenu}.dishes.${currentDishIndex}.description`, { defaultValue: dish.description })}</p>

                        </div>

                        <ChevronRight
                          className="gastro-menu-item-arrow"
                          size={16}
                        />

                      </article>
                        );
                      })}

                    </div>

                  </section>
                ));
              })()}

            </div>

            <div className="gastro-menu-bottom">
              <span>{t("brand.signature")}</span>
              <span>{t("gastronomy.menu.footer")}</span>
            </div>

          </div>

        </div>
      )}

    </main>
  );
}

export default Gastronomy;
