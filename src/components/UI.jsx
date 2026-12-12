import React from "react";

export function Arrow({ diagonal = false }) {
  return <span className="arrow" aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

export function BrandMark() {
  return <span className="brand-mark"><span className="mark-card">V</span><i /></span>;
}

export function PhoneMockup({ src, alt, className = "" }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-speaker" />
      <img src={src} alt={alt} />
    </div>
  );
}
