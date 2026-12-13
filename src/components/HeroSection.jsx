import React from "react";
import { Arrow, PhoneMockup } from "./UI";

export default function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="hero-inner shell">
        <div className="hero-copy reveal">
          <div className="eyebrow">
            <span className="pulse" /> VIZISWAP · DIGITAL BUSINESS CARD
          </div>
          <h1>
            Ready to
            <br />
            <em>connect?</em>
            <br />
            One scan<span className="period">.</span>
          </h1>
          <p className="hero-sub">
            Create your digital business card, show your QR code, or scan
            someone else's. ViziSwap keeps received cards in your Contacts for
            offline access.
          </p>
          <div className="hero-actions">
            <a className="button button-bright" href="#get-started">
              Get the app <Arrow diagonal />
            </a>
            <a className="text-link" href="#how">
              See how it works <span>↓</span>
            </a>
          </div>
          <div className="hero-proof">
            <div className="proof-icons" aria-hidden="true">
              <span>↗</span>
              <span>⌁</span>
              <span>▦</span>
            </div>
            <span>Send a card · Receive a card · Keep contacts</span>
          </div>
        </div>
        <div className="hero-art reveal" aria-label="ViziSwap app preview">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit-label label-top">SEND · RECEIVE · SAVE</div>
          <div className="float-chip chip-a">
            <span className="chip-icon" aria-hidden="true">
              ▦
            </span>
            <span>
              <b>Scan to connect</b>
              <small>Scan to receive a card</small>
            </span>
          </div>
          <PhoneMockup
            src="/screenshots/5.webp"
            alt="ViziSwap QR card sharing screen"
            className="hero-phone"
          />
          <div className="float-chip chip-b">
            <span className="online-dot" />
            <span>
              <b>Offline access</b>
              <small>Received cards stay accessible</small>
            </span>
          </div>
          <div className="hero-stamp">
            SWAP
            <br />
            HELLOS
            <br />
            <span>↗</span>
          </div>
        </div>
        <div className="hero-bottom">
          <span>DIGITAL CARD SHARING BY VIZISWAP</span>
          <span className="scroll-cue">
            SCROLL TO EXPLORE <b>↓</b>
          </span>
        </div>
      </div>
    </section>
  );
}
