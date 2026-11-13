"use client";

import React, { useEffect } from "react";
import { Icon, Button } from "./CommonUI";

type GalleryMedia = { type: "image" | "video"; src: string };

export function Lightbox({ media, title, index, setIndex, close }: {
  media: GalleryMedia[]; title: string; index: number; setIndex: (index: number) => void; close: () => void;
}) {
  const move = (delta: number) => setIndex((index + delta + media.length) % media.length);
  useEffect(() => {
    const handler = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [close, media.length, index]);

  const current = media[index];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${title} media viewer`}>
      <Button className="lightbox-close" ariaLabel="Close media viewer" onClick={close}><Icon name="close" size={24} /></Button>
      <Button className="lightbox-prev" ariaLabel="Previous media" onClick={() => move(-1)}>←</Button>
      {current.type === "video" ? <video key={current.src} src={current.src} controls autoPlay playsInline /> :
        <img key={current.src} src={current.src} alt={`${title}, gallery image ${index + 1}`} />}
      <Button className="lightbox-next" ariaLabel="Next media" onClick={() => move(1)}>→</Button>
      <p>{index + 1} of {media.length}</p>
    </div>
  );
}
