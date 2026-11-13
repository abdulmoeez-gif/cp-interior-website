"use client";

import { useEffect, useState } from "react";

export function PageLoader() {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const hideLoader = () => setIsHidden(true);

    if (document.readyState === "complete") {
      requestAnimationFrame(hideLoader);
      return;
    }

    window.addEventListener("load", hideLoader, { once: true });
    return () => window.removeEventListener("load", hideLoader);
  }, []);

  return (
    <div
      className={`page-loader${isHidden ? " page-loader--hidden" : ""}`}
      aria-hidden="true"
    >
      <div className="page-loader-content">
        <img
          className="page-loader-logo"
          src="/assets/fav.png"
          alt=""
          width="112"
          height="112"
          fetchPriority="high"
        />
        <div className="page-loader-progress" aria-hidden="true">
          <span />
        </div>
        <p>CRAFTING YOUR VISION...</p>
      </div>
    </div>
  );
}
