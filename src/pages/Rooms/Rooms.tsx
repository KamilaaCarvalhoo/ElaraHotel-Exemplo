
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowDown,
  ArrowRight,
  BedDouble,
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Maximize2,
  MoveUpRight,
  Ruler,
  Users,
  Waves,
  X,
  Box,
  Play,
  Film,
} from "lucide-react";
import { rooms } from "../../data/rooms";
import "./Rooms.css";

// Prefix public assets with Vite's base path.
// Works locally and on GitHub Pages.
const publicAsset = (path: string) => {
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
};

// Deluxe Room cinematic video
const deluxeVideo = "/videos/deluxe-room.mp4";

function Rooms() {
  const { t } = useTranslation();

  const [activePlan, setActivePlan] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState<{
    roomId: string;
    index: number;
  } | null>(null);

  const selectedPlanRoom = rooms.find(
    (room) => room.id === activePlan
  );

  const selectedImageRoom = activeImage
    ? rooms.find((room) => room.id === activeImage.roomId)
    : undefined;

  // Keyboard navigation and modal scroll lock
  useEffect(() => {
    if (!activePlan && !activeImage) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActivePlan(null);
        setActiveImage(null);
      }

      if (activeImage && selectedImageRoom) {
        if (event.key === "ArrowRight") {
          setActiveImage({
            ...activeImage,
            index:
              (activeImage.index + 1) %
              selectedImageRoom.gallery.length,
          });
        }

        if (event.key === "ArrowLeft") {
          setActiveImage({
            ...activeImage,
            index:
              (activeImage.index -
                1 +
                selectedImageRoom.gallery.length) %
              selectedImageRoom.gallery.length,
          });
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activePlan, activeImage, selectedImageRoom]);

  return (
    <main className="rooms-page">

      {/* HEADER */}
      <header className="rooms-header">
        <Link to="/" className="rooms-brand" aria-label="ELARA home">
          <span className="rooms-brand-mark">E</span>
          <span>ELARA</span>
        </Link>

        <nav
          className="rooms-nav"
          aria-label={t("rooms.accessibility.mainNavigation")}
        >
          <Link to="/">{t("nav.hotel")}</Link>
          <Link to="/rooms" className="is-active">
            {t("nav.rooms")}
          </Link>
          <Link to="/gastronomy">{t("nav.gastronomy")}</Link>
          <Link to="/experiences">{t("nav.experiences")}</Link>
        </nav>

        <Link to="/#booking" className="rooms-book-link">
          {t("nav.book")} <MoveUpRight size={14} />
        </Link>
      </header>

      {/* HERO */}
      <section className="rooms-hero">
        <div className="rooms-hero-image" />
        <div className="rooms-hero-shade" />

        <div className="rooms-hero-content">
          <span className="rooms-eyebrow">
            {t("rooms.hero.eyebrow")}
          </span>

          <h1>
            {t("rooms.hero.title")} <i>&amp;</i>
            <br />
            {t("rooms.hero.suites")}
          </h1>

          <p>{t("rooms.hero.description")}</p>

          <a href="#accommodations" className="rooms-discover">
            {t("rooms.hero.discover")} <ArrowDown size={15} />
          </a>
        </div>

        <span className="rooms-hero-index">
          01 — 03 <i /> {t("rooms.hero.index")}
        </span>

        <span className="rooms-hero-vertical">
          {t("rooms.hero.vertical")}
        </span>
      </section>

      {/* INTRO */}
      <section className="rooms-intro">
        <span className="rooms-eyebrow">
          {t("rooms.intro.eyebrow")}
        </span>

        <h2>
          {t("rooms.intro.title")}{" "}
          <i>{t("rooms.intro.titleEmphasis")}</i>
        </h2>

        <p>{t("rooms.intro.description")}</p>

        <span className="rooms-intro-rule" />

        <span className="rooms-intro-note">
          {t("rooms.intro.note")}
        </span>
      </section>

      {/* ACCOMMODATIONS */}
      <section className="rooms-list" id="accommodations">
        {rooms.map((room, index) => {
          const isPresidential =
            room.id === "presidential-suite";

          const isDeluxe = room.id === "deluxe-room";

          return (
            <article
              className={`room-entry ${
                index % 2 ? "room-entry-reverse" : ""
              } ${
                isPresidential
                  ? "room-entry-signature"
                  : ""
              }`}
              key={room.id}
            >

              {/* ROOM GALLERY */}
              <div
                className={`room-gallery ${
                  isPresidential
                    ? "room-gallery-presidential"
                    : ""
                }`}
              >
                {/* MAIN PHOTO */}
                <button
                  type="button"
                  className="room-main-photo room-photo-button"
                  onClick={() =>
                    setActiveImage({
                      roomId: room.id,
                      index: 0,
                    })
                  }
                  aria-label={t(
                    "rooms.accessibility.openGallery",
                    {
                      name: t(
                        `rooms.items.${room.id}.name`,
                        { defaultValue: room.name }
                      ),
                    }
                  )}
                >
                  <img
                    src={publicAsset(room.gallery[0])}
                    alt={t(
                      "rooms.accessibility.mainView",
                      {
                        name: t(
                          `rooms.items.${room.id}.name`,
                          { defaultValue: room.name }
                        ),
                      }
                    )}
                    loading={index === 0 ? "eager" : "lazy"}
                  />

                  <span className="photo-caption">
                    <span>01</span>{" "}
                    {isPresidential
                      ? t("rooms.gallery.presidential")
                      : t("rooms.gallery.roomPhotography")}
                  </span>

                  <span className="photo-expand">
                    <Expand size={15} />
                  </span>
                </button>

                {/* SECONDARY PHOTOS */}
                <div className="room-secondary-photos">
                  {room.gallery
                    .slice(1)
                    .map((image, imageIndex) => (
                      <button
                        className="room-secondary-photo room-photo-button"
                        key={image}
                        type="button"
                        onClick={() =>
                          setActiveImage({
                            roomId: room.id,
                            index: imageIndex + 1,
                          })
                        }
                        aria-label={t(
                          "rooms.accessibility.viewPhoto",
                          {
                            name: t(
                              `rooms.items.${room.id}.name`,
                              { defaultValue: room.name }
                            ),
                            number: imageIndex + 2,
                          }
                        )}
                      >
                        <img
                          src={publicAsset(image)}
                          alt={t(
                            "rooms.accessibility.photoView",
                            {
                              name: t(
                                `rooms.items.${room.id}.name`,
                                { defaultValue: room.name }
                              ),
                              number: imageIndex + 2,
                            }
                          )}
                          loading="lazy"
                        />

                        <span className="room-photo-number">
                          {String(imageIndex + 2).padStart(2, "0")}
                        </span>
                      </button>
                    ))}
                </div>

                {isPresidential && (
                  <div className="gallery-footnote">
                    <span>
                      {t("rooms.gallery.signatureCollection")}
                    </span>
                    <span>
                      {t("rooms.gallery.photoCount", {
                        count: room.gallery.length,
                      })}
                    </span>
                  </div>
                )}

                {/* DELUXE ROOM CINEMATIC VIDEO */}
                {isDeluxe && (
                  <section
                    className="deluxe-video-section"
                    aria-label="Deluxe Room cinematic video"
                    style={{
                      width: "100%",
                      marginTop: "36px",
                      gridColumn: "1 / -1",
                    }}
                  >
                    <div
                      className="deluxe-video-heading"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        marginBottom: "18px",
                      }}
                    >
                      <Film size={19} />

                      <span
                        style={{
                          fontSize: "10px",
                          letterSpacing: "3px",
                          textTransform: "uppercase",
                        }}
                      >
                        ELARA FILM COLLECTION
                      </span>
                    </div>

                    <div
                      className="deluxe-video-wrapper"
                      style={{
                        position: "relative",
                        width: "100%",
                        overflow: "hidden",
                        borderRadius: "8px",
                        background: "#111",
                      }}
                    >
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        poster={publicAsset(room.gallery[0])}
                        aria-label="Deluxe Room cinematic presentation"
                        style={{
                          display: "block",
                          width: "100%",
                          aspectRatio: "16 / 9",
                          objectFit: "cover",
                          background: "#111",
                        }}
                      >
                        <source
                          src={publicAsset(deluxeVideo)}
                          type="video/mp4"
                        />

                        Your browser does not support HTML5 video.
                      </video>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "12px",
                        marginTop: "13px",
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "10px",
                          letterSpacing: "2px",
                          textTransform: "uppercase",
                          opacity: 0.7,
                        }}
                      >
                        A CLOSER LOOK AT YOUR STAY
                      </span>

                      <span
                        style={{
                          fontSize: "10px",
                          letterSpacing: "1px",
                          opacity: 0.6,
                        }}
                      >
                        DELUXE ROOM · ELARA
                      </span>
                    </div>
                  </section>
                )}
              </div>

              {/* ROOM INFORMATION */}
              <div className="room-information">
                <span className="rooms-eyebrow">
                  <span className="eyebrow-line" />
                  {t(
                    `rooms.items.${room.id}.category`,
                    { defaultValue: room.category }
                  )}
                </span>

                <span className="room-index">
                  0{index + 1} / {t("rooms.labels.accommodation")}
                </span>

                <h2>
                  {t(
                    `rooms.items.${room.id}.name`,
                    { defaultValue: room.name }
                  )}
                </h2>

                <p className="room-tagline">
                  {t(
                    `rooms.items.${room.id}.tagline`,
                    { defaultValue: room.tagline }
                  )}
                </p>

                <p className="room-description">
                  {t(
                    `rooms.items.${room.id}.description`,
                    { defaultValue: room.description }
                  )}
                </p>

                {/* SPECS */}
                <div className="room-specs">
                  <span>
                    <Ruler size={17} />
                    <b>{room.area}</b>
                  </span>

                  <span>
                    <Users size={17} />
                    <b>
                      {t(
                        `rooms.items.${room.id}.guests`,
                        { defaultValue: room.guests }
                      )}
                    </b>
                  </span>

                  <span>
                    <BedDouble size={17} />
                    <b>
                      {t(
                        `rooms.items.${room.id}.beds`,
                        { defaultValue: room.beds }
                      )}
                    </b>
                  </span>

                  <span>
                    <Waves size={17} />
                    <b>
                      {t(
                        `rooms.items.${room.id}.view`,
                        { defaultValue: room.view }
                      )}
                    </b>
                  </span>
                </div>

                {/* HIGHLIGHTS */}
                <div className="room-highlights">
                  {room.highlights.map((item, itemIndex) => (
                    <span key={item}>
                      <Check size={14} />
                      {t(
                        `rooms.items.${room.id}.highlights.${itemIndex}`,
                        { defaultValue: item }
                      )}
                    </span>
                  ))}
                </div>

                {/* AMENITIES */}
                <div className="room-amenities">
                  <span className="amenities-title">
                    {t("rooms.labels.amenities")}
                  </span>

                  <p>
                    {room.amenities
                      .map((item, itemIndex) =>
                        t(
                          `rooms.items.${room.id}.amenities.${itemIndex}`,
                          { defaultValue: item }
                        )
                      )
                      .join("  ·  ")}
                  </p>
                </div>

                {/* ACTIONS */}
                <div className="room-actions">
                  <Link
                    to={`/rooms/${room.id}/3d`}
                    className="room-action-primary"
                  >
                    <span className="room-action-icon">
                      <Box size={19} />
                    </span>

                    <span className="room-action-copy">
                      <small>
                        {t("rooms.actions.interactive")}
                      </small>
                      <strong>
                        {t("rooms.actions.explore3d")}
                      </strong>
                    </span>

                    <ArrowRight
                      size={19}
                      className="room-action-arrow"
                    />
                  </Link>

                  <button
                    className="room-action-secondary"
                    onClick={() => setActivePlan(room.id)}
                    type="button"
                  >
                    <Ruler size={17} />
                    {t("rooms.actions.floorPlan")}
                    <Expand size={14} />
                  </button>
                </div>

                <Link
                  to="/#booking"
                  className="room-reserve-link"
                >
                  {t("rooms.actions.reserve")}
                  <MoveUpRight size={14} />
                </Link>
              </div>
            </article>
          );
        })}
      </section>

      {/* CLOSING */}
      <section className="rooms-closing">
        <div className="rooms-closing-image" />

        <div className="rooms-closing-content">
          <span className="rooms-eyebrow">
            {t("rooms.closing.eyebrow")}
          </span>

          <h2>
            {t("rooms.closing.title")}
            <br />
            <i>{t("rooms.closing.titleEmphasis")}</i>
          </h2>

          <Link to="/#booking">
            {t("rooms.closing.action")}
            <ArrowRight size={16} />
          </Link>
        </div>

        <span className="rooms-closing-index">
          ELARA · {t("brand.signature")}
        </span>
      </section>

      {/* FOOTER */}
      <footer className="rooms-footer">
        <Link to="/" className="rooms-footer-brand">
          ELARA
        </Link>

        <span>{t("brand.signature")}</span>

        <span>
          © {new Date().getFullYear()} ELARA.{" "}
          {t("rooms.footer.rights")}
        </span>
      </footer>

      {/* FLOOR PLAN MODAL */}
      {selectedPlanRoom && (
        <div
          className="floorplan-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={t(
            "rooms.accessibility.floorPlanFor",
            {
              name: t(
                `rooms.items.${selectedPlanRoom.id}.name`,
                { defaultValue: selectedPlanRoom.name }
              ),
            }
          )}
          onClick={() => setActivePlan(null)}
        >
          <div
            className="floorplan-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="floorplan-modal-header">
              <div>
                <span className="rooms-eyebrow">
                  {t("rooms.floorPlan.eyebrow")} <i />{" "}
                  {t("rooms.floorPlan.layout")}
                </span>

                <h3>{selectedPlanRoom.name}</h3>

                <p>
                  {t("rooms.floorPlan.description")}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActivePlan(null)}
                aria-label={t(
                  "rooms.accessibility.closeFloorPlan"
                )}
              >
                <X size={21} />
              </button>
            </div>

            <div className="floorplan-image-wrap">
              <img
                src={publicAsset(selectedPlanRoom.floorPlan)}
                alt={t(
                  "rooms.accessibility.floorPlanFor",
                  {
                    name: t(
                      `rooms.items.${selectedPlanRoom.id}.name`,
                      { defaultValue: selectedPlanRoom.name }
                    ),
                  }
                )}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                  event.currentTarget.parentElement?.classList.add(
                    "floorplan-missing"
                  );
                }}
              />

              <div className="floorplan-placeholder">
                <Ruler size={32} />
                <strong>{t("rooms.actions.floorPlan")}</strong>
                <span>
                  Place your floor plan at:{" "}
                  {selectedPlanRoom.floorPlan}
                </span>
              </div>
            </div>

            <div className="floorplan-modal-footer">
              <span>{t("rooms.floorPlan.collection")}</span>

              <a
                href={publicAsset(selectedPlanRoom.floorPlan)}
                target="_blank"
                rel="noreferrer"
                className="floorplan-open"
              >
                {t("rooms.floorPlan.openFullSize")}
                <Maximize2 size={15} />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* PHOTO LIGHTBOX */}
      {selectedImageRoom && activeImage && (
        <div
          className="room-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t(
            "rooms.accessibility.galleryFor",
            {
              name: t(
                `rooms.items.${selectedImageRoom.id}.name`,
                { defaultValue: selectedImageRoom.name }
              ),
            }
          )}
          onClick={() => setActiveImage(null)}
        >
          <button
            className="lightbox-close"
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label={t(
              "rooms.accessibility.closeGallery"
            )}
          >
            <X size={23} />
          </button>

          <button
            className="lightbox-arrow lightbox-prev"
            type="button"
            aria-label={t(
              "rooms.accessibility.previousPhoto"
            )}
            onClick={(event) => {
              event.stopPropagation();

              setActiveImage({
                ...activeImage,
                index:
                  (activeImage.index -
                    1 +
                    selectedImageRoom.gallery.length) %
                  selectedImageRoom.gallery.length,
              });
            }}
          >
            <ChevronLeft size={28} />
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={publicAsset(
                selectedImageRoom.gallery[activeImage.index]
              )}
              alt={t(
                "rooms.accessibility.imageNumber",
                {
                  name: t(
                    `rooms.items.${selectedImageRoom.id}.name`,
                    { defaultValue: selectedImageRoom.name }
                  ),
                  number: activeImage.index + 1,
                }
              )}
            />

            <div className="lightbox-caption">
              <span>{selectedImageRoom.name}</span>

              <strong>
                {String(activeImage.index + 1).padStart(2, "0")}
                {" "}
                <i>/</i>
                {" "}
                {String(
                  selectedImageRoom.gallery.length
                ).padStart(2, "0")}
              </strong>
            </div>
          </div>

          <button
            className="lightbox-arrow lightbox-next"
            type="button"
            aria-label={t(
              "rooms.accessibility.nextPhoto"
            )}
            onClick={(event) => {
              event.stopPropagation();

              setActiveImage({
                ...activeImage,
                index:
                  (activeImage.index + 1) %
                  selectedImageRoom.gallery.length,
              });
            }}
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </main>
  );
}

export default Rooms;
