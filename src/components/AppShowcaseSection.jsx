import React, { useEffect, useState } from "react";
import { screenshots } from "../data/screenshots";
import { PhoneMockup } from "./UI";

export default function AppShowcaseSection() {
  const [activeShot, setActiveShot] = useState(null);

  useEffect(() => {
    if (!activeShot) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setActiveShot(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activeShot]);

  return (
    <section className="experience section-pad" id="inside">
      <div className="shell">
        <div className="experience-heading">
          <div>
            <div className="eyebrow dark-eyebrow">A LOOK INSIDE VIZISWAP</div>
            <h2>
              A closer look at
              <br />
              <em>the app screens.</em>
            </h2>
          </div>
          <p>
            Explore the real ViziSwap app screens, from the Home actions to card
            preview and sharing options.
          </p>
        </div>
        <div className="showcase reveal">
          <div className="showcase-note">
            <span className="note-line" />
            <span>01 — YOUR DIGITAL INTRODUCTION</span>
            <h3>
              Your card details.
              <br />
              Ready to share.
            </h3>
            <p>
              The preview screen displays the name, role, company, phone number,
              email and address entered for the digital card.
            </p>
            <span className="note-coordinate">VIZISWAP / CARD VIEW</span>
          </div>
          <div className="showcase-phone-wrap">
            <PhoneMockup
              src="/screenshots/7.webp"
              alt="Preview of a ViziSwap digital business card"
              className="showcase-phone"
              lazy
            />
            <div className="round-note">
              YOUR
              <br />
              CARD
              <br />
              <b>↗</b>
            </div>
          </div>
          <div className="showcase-side">
            <div className="side-caption">OPTIONS SHOWN IN THE APP</div>
            <div className="mini-feature">
              <span>↗</span>
              <div>
                <b>Public card link</b>
                <small>Copy and share your ViziSwap card URL.</small>
              </div>
            </div>
            <div className="mini-feature">
              <span>▦</span>
              <div>
                <b>QR code</b>
                <small>Display the code on Send My Card.</small>
              </div>
            </div>
            <div className="mini-feature">
              <span>⌂</span>
              <div>
                <b>Export & share</b>
                <small>Full-screen QR, QR export, public link or .vcf.</small>
              </div>
            </div>
          </div>
        </div>
        <div className="screen-strip reveal">
          {screenshots.map((shot) => (
            <div className="screen-tile" key={shot.src}>
              <button
                className="screen-image"
                type="button"
                onClick={() => setActiveShot(shot)}
                aria-label={`Enlarge: ${shot.alt}`}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                />
                <span className="zoom-hint">↗</span>
              </button>
              <div className="screen-meta">
                <span>{shot.tag}</span>
                <b>{shot.title}</b>
              </div>
            </div>
          ))}
        </div>
        {activeShot && (
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="App screenshot preview"
            onClick={() => setActiveShot(null)}
          >
            <button
              className="lightbox-close"
              type="button"
              onClick={() => setActiveShot(null)}
              aria-label="Close preview"
            >
              ×
            </button>
            <div
              className="lightbox-content"
              onClick={(event) => event.stopPropagation()}
            >
              <img src={activeShot.src} alt={activeShot.alt} />
              <p>{activeShot.title}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
