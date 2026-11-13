"use client";

import React, { useState } from "react";
import { Project } from "@/types";
import { projects, filters } from "@/data/portfolioData";
import { Eyebrow, Button, Icon } from "./CommonUI";

export function ProjectCard({ project, openProject }: { project: Project; openProject: (project: Project) => void }) {
  const mediaCount = project.images.length + (project.videos?.length ?? 0);
  return (
    <article className="project-card">
      <button type="button" className="project-image-button" onClick={() => openProject(project)} aria-label={`Open ${project.title}`}>
        <img src={project.images[0]} alt={project.title} />
        <span className="image-count">▧ {mediaCount} media</span>
      </button>
      <div className="project-card-body"><div><h3>{project.title}</h3><p>{project.category}</p></div>
        <Button className="project-link" onClick={() => openProject(project)}>View Project <Icon name="arrow" size={14} /></Button>
      </div>
    </article>
  );
}

export function Projects({ openProject }: { openProject: (project: Project) => void }) {
  const [category, setCategory] = useState<string | null>(null);
  const visible = category ? projects.filter((project) => project.category === category) : [];
  return (
    <section id="work" className="section work-section">
      <div className="container">
        <div className="projects-head">
          <div className="section-heading"><Eyebrow>Our Work</Eyebrow><h2>{category ?? "Explore Projects by Category"}</h2>
            <p>{category ? `Browse our projects in ${category}.` : "Choose a category to explore its projects and project galleries."}</p></div>
          {category && <Button className="filter active" onClick={() => setCategory(null)}>← All Categories</Button>}
        </div>
        {!category ? (
          <div className="category-grid">
            {filters.filter((item) => item !== "All Projects").map((item) => {
              const count = projects.filter((project) => project.category === item).length;
              const cover = projects.find((project) => project.category === item)?.images[0];
              return <button type="button" className="category-card" key={item} onClick={() => setCategory(item)}>
                {cover && <img src={cover} alt="" />}<span><strong>{item}</strong><small>{count} {count === 1 ? "project" : "projects"}</small></span>
              </button>;
            })}
          </div>
        ) : visible.length ? (
          <div className="projects-grid">{visible.map((project) => <ProjectCard key={project.id} project={project} openProject={openProject} />)}</div>
        ) : <p className="empty-category">Projects in this category will be added soon.</p>}
      </div>
    </section>
  );
}
