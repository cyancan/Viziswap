import React from "react";
import { Arrow } from "./UI";

const steps = [
  ["01", "Create My Card", "Use My Card to add your name, role and contact details, then preview the digital card."],
  ["02", "Send or receive", "Choose Send My Card to display your QR code, or Receive a Card to scan another person's code."],
  ["03", "Save the contact", "The card you receive is saved in Contacts for offline access."],
];

export default function HowItWorksSection() {
  return (
    <section className="how section-pad" id="how">
      <div className="shell how-layout">
        <div className="how-intro">
          <div className="eyebrow"><span className="pulse" /> THREE STEPS. THAT'S THE FLOW.</div>
          <h2>Create. Scan.<br /><em>Keep the card.</em></h2>
          <p>The flow shown in the app is simple: create your card, exchange it using a QR code, then find received cards in Contacts.</p>
          <a href="#get-started" className="inline-arrow">Make your first card <Arrow diagonal /></a>
        </div>
        <div className="steps reveal">
          {steps.map(([number, title, description], index) => (
            <div className="step" key={number}>
              <div className="step-index">{number}<span /></div>
              <div><h3>{title}</h3><p>{description}</p></div>
              <span className="step-arrow">{index === 2 ? "✳" : "↘"}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
