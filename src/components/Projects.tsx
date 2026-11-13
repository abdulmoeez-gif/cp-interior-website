"use client";

import React from "react";
import Link from "next/link";
import { Project } from "@/types";
import { projects, filters } from "@/data/portfolioData";
import { Eyebrow, Icon } from "./CommonUI";

export const toSlug = (value: string) => value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function ProjectCard({ project }: { project: Project }) {
  const mediaCount = project.images.length + (project.videos?.length ?? 0);
  return (
    <article className="project-card">
      <Link href={`/projects/${toSlug(project.category)}/${toSlug(project.title)}`} className="project-image-button" aria-label={`Open ${project.title}`}>
        <img src={project.images[0]} alt={project.title} />
        <span className="image-count">▧ {mediaCount} media</span>
      </Link>
      <div className="project-card-body"><div><h3>{project.title}</h3><p>{project.category}</p></div>
        <Link className="project-link" href={`/projects/${toSlug(project.category)}/${toSlug(project.title)}`}>View Project <Icon name="arrow" size={14} /></Link>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="work" className="section work-section">
      <div className="container">
        <div className="projects-head">
          <div className="section-heading"><Eyebrow>Our Projects</Eyebrow><h2>Explore Projects by Category</h2>
            <p>Choose a category to explore its projects and project galleries.</p></div>
        </div>
        <div className="category-grid">
          {filters.filter((item) => item !== "All Projects").map((item) => {
            const count = projects.filter((project) => project.category === item).length;
            const cover = projects.find((project) => project.category === item)?.images[0];
            return <Link href={`/projects/${toSlug(item)}`} className="category-card" key={item}>
              {cover && <img src={cover} alt="" />}<span><strong>{item}</strong><small>{count} {count === 1 ? "project" : "projects"}</small></span>
            </Link>;
          })}
        </div>
      </div>
    </section>
  );
}
