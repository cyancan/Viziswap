import React, { useState } from "react";
import { Arrow, BrandMark } from "./UI";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="nav-wrap">
      <nav className="nav shell" aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="ViziSwap home">
          <BrandMark />
          <span>
            vizi<span>swap</span>
          </span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
        <div className={`nav-links ${open ? "is-open" : ""}`}>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#why" onClick={closeMenu}>
            Features
          </a>
          <a href="#how" onClick={closeMenu}>
            How it works
          </a>
          <a href="#inside" onClick={closeMenu}>
            The experience
          </a>
          <a className="nav-cta" href="#get-started" onClick={closeMenu}>
            Get the app <Arrow diagonal />
          </a>
        </div>
      </nav>
    </header>
  );
}
