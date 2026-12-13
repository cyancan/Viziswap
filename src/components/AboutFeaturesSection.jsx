import React from "react";
import { features } from "../data/features";
import { Arrow } from "./UI";

function AboutApp() {
  return (
    <section className="about-app section-pad" id="about">
      <div className="shell about-layout">
        <div className="about-visual reveal">
          <div className="about-visual-label">
            VIZISWAP APP · HOME <span>✳</span>
          </div>
          <div className="about-image-frame">
            <img
              width="720"
              height="1600"
              loading="lazy"
              src="/screenshots/1.webp"
              alt="ViziSwap home screen showing Send My Card and Receive a Card options"
            />
          </div>
          <div className="about-floating-note">
            <span className="about-note-icon">↔</span>
            <span>
              <b>Give a card. Get a connection.</b>
              <small>One simple exchange, either way.</small>
            </span>
          </div>
          <span className="about-visual-index">VIZISWAP / 001</span>
        </div>
        <div className="about-copy reveal">
          <div className="eyebrow">
            <span className="pulse" /> WHAT YOU CAN DO IN VIZISWAP
          </div>
          <h2>
            Your card.
            <br />
            <em>Ready to exchange.</em>
          </h2>
          <p className="about-lead">
            ViziSwap lets you create a digital business card and exchange it by
            scanning a QR code.
          </p>
          <p className="about-body">
            From Home, choose Send My Card to display your QR code, or Receive a
            Card to scan another person's code. Your card can also be shared as
            a public link or a .vcf contact file. Cards you receive appear in
            Contacts and are available offline.
          </p>
          <div className="about-points">
            <div>
              <span>01</span>
              <b>Create</b>
              <small>Add your name, role, photo and contact details.</small>
            </div>
            <div>
              <span>02</span>
              <b>Exchange</b>
              <small>Display your QR or scan someone else's.</small>
            </div>
            <div>
              <span>03</span>
              <b>Reconnect</b>
              <small>Find received cards in Contacts, even offline.</small>
            </div>
          </div>
          <a href="#how" className="inline-arrow about-link">
            Follow the three-step flow <Arrow diagonal />
          </a>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="features section-pad" id="why">
      <div className="shell">
        <div className="section-head">
          <div>
            <div className="eyebrow dark-eyebrow">
              VIZISWAP · FOUR CORE CAPABILITIES
            </div>
            <h2>
              Everything your card
              <br />
              <em>needs to do.</em>
            </h2>
          </div>
          <p>
            Card creation, QR exchange, contact saving and local data controls,
            all in one app.
          </p>
        </div>
        <div className="feature-grid reveal">
          {features.map((feature) => (
            <article className={`feature-card ${feature.tone}`} key={feature.n}>
              <div className="feature-top">
                <span className="feature-icon" aria-hidden="true">
                  {feature.icon}
                </span>
                <span className="feature-number">{feature.n} / 04</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <span className="feature-spark" aria-hidden="true">
                ✳
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutFeaturesSection() {
  return (
    <>
      <AboutApp />
      <FeaturesSection />
    </>
  );
}
