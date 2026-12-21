
import { useEffect, useState } from "react";
import "./Intro.css";

interface IntroProps {
  onComplete: () => void;
}

export default function Intro({ onComplete }: IntroProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("loading");

  useEffect(() => {
    const start = Date.now();
    const duration = 4000;

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const percentage = Math.min(
        Math.round((elapsed / duration) * 100),
        100
      );

      setProgress(percentage);

      if (percentage >= 100) {
        window.clearInterval(interval);
        setPhase("complete");
      }
    }, 35);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (phase !== "complete") return;

    const timeout = window.setTimeout(() => {
      setPhase("exit");
    }, 700);

    const finish = window.setTimeout(() => {
      onComplete();
    }, 1700);

    return () => {
      window.clearTimeout(timeout);
      window.clearTimeout(finish);
    };
  }, [phase, onComplete]);

  return (
    <section className={`intro intro--${phase}`}>
      <div className="intro__image" />
      <div className="intro__overlay" />

      <div className="intro__content">
        <span className="intro__eyebrow">
          MEDITERRANEAN HOTEL & RESORT
        </span>

        <div className="intro__monogram">
          E
        </div>

        <h1 className="intro__logo">ELARA</h1>

        <span className="intro__tagline">
          A WORLD OF TIMELESS BEAUTY
        </span>

        <div className="intro__loader">
          <div className="intro__loader-track">
            <div
              className="intro__loader-progress"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="intro__loader-info">
            <span>
              {progress < 100 ? "PREPARING YOUR EXPERIENCE" : "WELCOME TO ELARA"}
            </span>

            <span>{progress}%</span>
          </div>
        </div>
      </div>

      <span className="intro__bottom">
        AN EXPERIENCE BEYOND EXPECTATION
      </span>
    </section>
  );
}
