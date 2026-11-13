"use client";

import React, { useEffect, useState } from "react";
import { Icon, Button, LinkButton, Logo } from "./CommonUI";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#work" },
  { label: "About Us", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export function Header({ onNavigateHome }: { onNavigateHome?: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => {
    setOpen(false);
    if (onNavigateHome) onNavigateHome();
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " site-header--scrolled" : ""}`}>
      <div className="container header-inner">
        <a href="#home" className="logo-link" onClick={close}><Logo /></a>
        <nav className={open ? "nav nav--open" : "nav"} aria-label="Main navigation">
          {navigation.map((item, index) => (
            <a key={item.href} className={index === 0 ? "active" : ""} href={item.href} onClick={close}>
              {item.label}
            </a>
          ))}
        </nav>
        <LinkButton href="#contact" className="quote-button" onClick={close}>
          Get a Quote <Icon name="arrow" size={15} />
        </LinkButton>
        <Button className="menu-button" ariaLabel="Toggle menu" onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} size={22} />
        </Button>
      </div>
    </header>
  );
}
