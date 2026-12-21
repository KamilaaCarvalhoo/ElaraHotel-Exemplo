
import { ArrowRight } from "lucide-react";
import Reveal from "../Reveal/Reveal";
import "./Experience.css";

export default function Experience() {
  return (
    <section className="experience-section">

      <div className="experience-container">

        <div className="experience-image-wrapper">
          <Reveal className="experience-image-reveal">
            <img
              src="/images/elara-experience.jpg"
              alt="Mediterranean luxury hotel terrace overlooking the sea"
              className="experience-image"
              loading="lazy"
            />
          </Reveal>

          <div className="experience-image-caption">
            <span>01 / THE ART OF LIVING</span>
            <span>ELARA COLLECTION</span>
          </div>
        </div>

        <div className="experience-content">

          <Reveal>
            <span className="experience-overline">
              A PLACE BEYOND EXPECTATIONS
            </span>
          </Reveal>

          <Reveal delay={150}>
            <h2>
              The beauty of
              <br />
              <em>slowing down.</em>
            </h2>
          </Reveal>

          <Reveal delay={250}>
            <div className="experience-divider" />
          </Reveal>

          <Reveal delay={350}>
            <p>
              Discover a sanctuary where Mediterranean
              architecture meets thoughtful hospitality.
              Every detail is designed to create moments
              that stay with you long after your journey ends.
            </p>
          </Reveal>

          <Reveal delay={450}>
            <a href="#architecture" className="experience-link">
              <span>DISCOVER OUR PHILOSOPHY</span>
              <ArrowRight size={17} />
            </a>
          </Reveal>

          <Reveal delay={550}>
            <span className="experience-signature">
              ELARA — MEDITERRANEAN HOTEL & RESORT
            </span>
          </Reveal>

        </div>

      </div>

    </section>
  );
}
