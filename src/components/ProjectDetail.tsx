"use client";

import React, { useEffect, useState } from "react";
import { Project } from "@/types";
import { projects } from "@/data/portfolioData";
import { Eyebrow, Button, Icon } from "./CommonUI";
import { ProjectCard } from "./Projects";
import { Lightbox } from "./Lightbox";

export function ProjectDetail({
  project,
  close,
  openProject,
}: {
  project: Project;
  close: () => void;
  openProject: (project: Project) => void;
}) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [project.id]);

  const related = projects.filter((item) => item.id !== project.id).slice(0, 3);

  return (
    <main className="project-page">
      <section className="project-hero">
        <img src={project.images[0]} alt={project.title} />
        <div className="project-hero-shade" />
        <div className="container">
          <Button className="back-button" onClick={close}>
            ← Back to projects
          </Button>
          <span>{project.category}</span>
          <h1>{project.title}</h1>
        </div>
      </section>

      <section className="section project-overview">
        <div className="container overview-grid">
          <div>
            <Eyebrow>Project Overview</Eyebrow>
            <h2>
              Designed with purpose.
              <br />
              Built with precision.
            </h2>
          </div>
          <div>
            <p>{project.description}</p>
            <h3>Services involved</h3>
            <ul>
              {project.services.map((item) => (
                <li key={item}>
                  <Icon name="check" size={15} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section gallery-section">
        <div className="container">
          <div className="section-heading split-heading">
            <div>
              <Eyebrow>Project Gallery</Eyebrow>
              <h2>Explore the details</h2>
            </div>
            <p>{project.images.length} project images</p>
          </div>
          <div className="gallery-grid">
            {project.images.map((image, index) => (
              <Button
                key={`${image}-${index}`}
                className={
                  index === 0
                    ? "gallery-image gallery-image--large"
                    : "gallery-image"
                }
                onClick={() => setLightbox(index)}
              >
                <img
                  src={image}
                  alt={`${project.title}, gallery image ${index + 1}`}
                />
                <span>View image</span>
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section className="section related-section">
        <div className="container">
          <div className="section-heading">
            <Eyebrow>More Work</Eyebrow>
            <h2>Related Projects</h2>
          </div>
          <div className="projects-grid">
            {related.map((item) => (
              <ProjectCard
                key={item.id}
                project={item}
                openProject={openProject}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="project-cta">
        <div>
          <h2>Have a similar project in mind?</h2>
          <p>
            Share your brief and let’s explore the right creative and production solution.
          </p>
        </div>
        <Button
          onClick={() => {
            close();
            setTimeout(() => {
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }, 50);
          }}
        >
          Discuss a Similar Project <Icon name="arrow" size={17} />
        </Button>
      </section>

      {lightbox !== null && (
        <Lightbox
          project={project}
          index={lightbox}
          setIndex={(idx) => setLightbox(idx)}
          close={() => setLightbox(null)}
        />
      )}
    </main>
  );
}
