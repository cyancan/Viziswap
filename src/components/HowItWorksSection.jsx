import React from "react";
import { Arrow } from "./UI";
import { steps } from "../data/steps";

export default function HowItWorksSection() {
  return (
    <section className="how section-pad" id="how">
      <div className="shell how-layout">
        <div className="how-intro">
          <div className="eyebrow">
            <span className="pulse" /> THREE STEPS. THAT'S THE FLOW.
          </div>
          <h2>
            Create. Scan.
            <br />
            <em>Keep the card.</em>
          </h2>
          <p>
            The flow shown in the app is simple: create your card, exchange it
            using a QR code, then find received cards in Contacts.
          </p>
          <a href="#get-started" className="inline-arrow">
            Get the app on Google Play <Arrow diagonal />
          </a>
        </div>
        <div className="steps reveal">
          {steps.map(({ number, title, description }, index) => (
            <div className="step" key={number}>
              <div className="step-index">
                {number}
                <span />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <span className="step-arrow">{index === 2 ? "✳" : "↘"}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
