import React, { useState } from "react";

const navItems = [
  { href: "/digital-factory/", label: "Digital Factory" },
  { href: "/#how-we-work", label: "How We Work" },
  { href: "/#engagement", label: "Engagement" },
  { href: "/#inquiry", label: "Start Here" },
];

export function Logo({ href }) {
  const Element = href ? "a" : "div";
  return (
    <Element className="logo" href={href}>
      <img className="logo-icon" src="/jf_logo.png" alt="" aria-hidden="true" />
      <span>TFM Studio</span>
    </Element>
  );
}

export function Header({ currentPage, onSchedule }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="header-wrap">
      <div className="header-pill">
        <Logo href={currentPage ? "/" : undefined} />
        <nav aria-label="Main navigation">
          {navItems.map((item) => (
            <a href={item.href} key={item.href} aria-current={item.href === currentPage ? "page" : undefined}>
              {item.label}
            </a>
          ))}
        </nav>
        {onSchedule ? (
          <button className="nav-cta" onClick={onSchedule}>Schedule Call</button>
        ) : (
          <a className="nav-cta" href="/#inquiry">Schedule Call</a>
        )}
        <button
          className={`mobile-menu ${open ? "active" : ""}`}
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <div id="mobile-navigation" className={`mobile-nav ${open ? "active" : ""}`}>
        {navItems.map((item) => (
          <a
            href={item.href}
            key={item.href}
            aria-current={item.href === currentPage ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </div>
    </header>
  );
}
