import React from "react";
import { Arrow, BrandMark } from "./UI";

function QuoteBand() {
  return (
    <section className="quote-band">
      <div className="shell quote-inner">
        <span className="quote-mark">“</span>
        <p>
          Exchange a digital business card with a QR scan — or share it as a
          link or contact file.
        </p>
        <span className="quote-aside">
          THE VIZISWAP IDEA <b>✳</b>
        </span>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="cta section-pad" id="get-started">
      <div className="shell cta-box reveal">
        <div className="cta-orb orb-one" />
        <div className="cta-orb orb-two" />
        <div className="eyebrow">
          <span className="pulse" /> VIZISWAP · CURRENTLY IN CLOSED TESTING
        </div>
        <h2>
          Ready to try
          <br />
          <em>ViziSwap?</em>
        </h2>
        <p>
          Explore the Android app and its digital card, QR sharing and
          received-contact features.
        </p>
        <span className="beta-note">
          Currently in closed testing on Google Play. Beta access may be
          required.
        </span>
        <a
          className="button button-light"
          href="https://play.google.com/store/apps/details?id=com.viziswap.app"
          target="_blank"
          rel="noreferrer"
        >
          View ViziSwap on Google Play <Arrow diagonal />
        </a>
        <span className="cta-foot">VIZISWAP · DIGITAL CARD EXCHANGE</span>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <a className="brand footer-brand" href="#top">
          <BrandMark />
          <span>
            vizi<span>swap</span>
          </span>
        </a>
        <span>Make connections feel effortless.</span>
        <div>
          <a href="#about">About ViziSwap</a>
          <a href="#why">Explore</a>
          <a href="#how">How it works</a>
          <a href="https://www.organimind.com" target="_blank" rel="noreferrer">
            OrganiMind <Arrow diagonal />
          </a>
        </div>
        <small>
          © {new Date().getFullYear()} ViziSwap. A product by OrganiMind.{" "}
          <a className="back-top" href="#top">
            BACK TO TOP ↑
          </a>
        </small>
      </div>
    </footer>
  );
}

export default function CtaFooter() {
  return (
    <>
      <QuoteBand />
      <CallToAction />
      <Footer />
    </>
  );
}
