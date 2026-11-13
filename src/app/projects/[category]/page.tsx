"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProjectCard, toSlug } from "@/components/Projects";
import { projects, filters } from "@/data/portfolioData";
import { Eyebrow } from "@/components/CommonUI";
import { ScrollToTop, FloatingWhatsApp } from "@/components/FloatingActions";

export default function ProjectCategoryPage() {
  const params = useParams<{ category: string }>();
  const category = filters.find((item) => toSlug(item) === params.category);
  const items = projects.filter((project) => project.category === category);
  return <>
    <Header />
    <main className="section work-section category-page">
      <div className="container">
        <Link href="/#work" className="text-link">← Back to Our Projects</Link>
        <div className="section-heading category-page-heading"><Eyebrow>Our Projects</Eyebrow><h1>{category ?? "Category not found"}</h1>
          <p>{category ? `Explore our ${category} projects.` : "This project category could not be found."}</p></div>
        {items.length ? <div className="projects-grid">{items.map((project) => <ProjectCard key={project.id} project={project} />)}</div> :
          category ? <p className="empty-category">Projects in this category will be added soon.</p> : null}
      </div>
    </main>
    <Footer /><FloatingWhatsApp /><ScrollToTop />
  </>;
}
