"use client";

import { useEffect, useState } from "react";

export function PageLoader() {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let pageLoaded = document.readyState === "complete";
    let minimumTimePassed = false;

    const tryToHide = () => {
      if (pageLoaded && minimumTimePassed) setIsHidden(true);
    };

    const onLoad = () => {
      pageLoaded = true;
      tryToHide();
    };

    const timer = window.setTimeout(() => {
      minimumTimePassed = true;
      tryToHide();
    }, 2500);

    if (!pageLoaded) window.addEventListener("load", onLoad, { once: true });
    else tryToHide();

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <div
      className={`page-loader-premium${isHidden ? " page-loader-premium--hidden" : ""}`}
      aria-hidden="true"
    >
      <div className="loader-composition">
        <span className="loader-accent" />
        <img
          className="loader-brand-mark"
          src="/assets/fav.png"
          alt=""
          width="88"
          height="88"
          fetchPriority="high"
        />
        <div className="loader-wordmark">CP INTERIOR</div>
        <div className="loader-descriptor">CREATIVE PRODUCTION</div>
        <div className="loader-track"><span /></div>
        <p className="loader-caption">PREPARING YOUR EXPERIENCE</p>
      </div>
      <span className="loader-corner loader-corner--left">CP / 01</span>
      <span className="loader-corner loader-corner--right">LAHORE · PAKISTAN</span>
    </div>
  );
}
