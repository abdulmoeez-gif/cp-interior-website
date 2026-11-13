"use client";

import React, { useEffect } from "react";
import { Project } from "@/types";
import { Icon, Button } from "./CommonUI";

export function Lightbox({
  project,
  index,
  setIndex,
  close,
}: {
  project: Project;
  index: number;
  setIndex: (index: number) => void;
  close: () => void;
}) {
  const move = (delta: number) =>
    setIndex((index + delta + project.images.length) % project.images.length);

  useEffect(() => {
    const handler = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [close, project.images.length]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} image viewer`}
    >
      <Button
        className="lightbox-close"
        ariaLabel="Close image viewer"
        onClick={close}
      >
        <Icon name="close" size={24} />
      </Button>
      <Button
        className="lightbox-prev"
        ariaLabel="Previous image"
        onClick={() => move(-1)}
      >
        ←
      </Button>
      <img
        key={project.images[index]}
        src={project.images[index]}
        alt={`${project.title}, gallery image ${index + 1}`}
      />
      <Button
        className="lightbox-next"
        ariaLabel="Next image"
        onClick={() => move(1)}
      >
        →
      </Button>
      <p>
        {index + 1} of {project.images.length}
      </p>
    </div>
  );
}
