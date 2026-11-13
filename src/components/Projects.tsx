"use client";

import React, { useState } from "react";
import { Project } from "@/types";
import { projects, filters } from "@/data/portfolioData";
import { Eyebrow, Button, Icon } from "./CommonUI";

export function ProjectCard({
  project,
  openProject,
}: {
  project: Project;
  openProject: (project: Project) => void;
}) {
  return (
    <article className="project-card">
      <button
        type="button"
        className="project-image-button"
        onClick={() => openProject(project)}
        aria-label={`Open ${project.title}`}
      >
        <img src={project.images[0]} alt={project.title} />
        <span className="image-count">▧ {project.images.length}</span>
      </button>
      <div className="project-card-body">
        <div>
          <h3>{project.title}</h3>
          <p>{project.category}</p>
        </div>
        <Button className="project-link" onClick={() => openProject(project)}>
          View Project <Icon name="arrow" size={14} />
        </Button>
      </div>
    </article>
  );
}

export function Projects({
  openProject,
}: {
  openProject: (project: Project) => void;
}) {
  const [filter, setFilter] = useState("All Projects");
  const visible =
    filter === "All Projects"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section id="work" className="section work-section">
      <div className="container">
        <div className="projects-head">
          <div className="section-heading">
            <Eyebrow>Our Work</Eyebrow>
            <h2>Selected Projects</h2>
            <p>
              A glimpse into our work across exhibitions, custom fabrication, retail activations, furniture, CNC and printing.
            </p>
          </div>
          <div className="filter-row" role="group" aria-label="Project filters">
            {filters.map((item) => (
              <Button
                key={item}
                className={filter === item ? "filter active" : "filter"}
                onClick={() => setFilter(item)}
              >
                {item}
              </Button>
            ))}
          </div>
        </div>
        <div className="projects-grid">
          {visible.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              openProject={openProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
