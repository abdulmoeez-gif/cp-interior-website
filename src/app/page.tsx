"use client";

import React, { useEffect, useState } from "react";
import { Project } from "@/types";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ProjectDetail } from "@/components/ProjectDetail";
import { ScrollToTop, FloatingWhatsApp } from "@/components/FloatingActions";

export default function Home() {
  const [project, setProject] = useState<Project | null>(null);

  const openProject = (item: Project) => {
    setProject(item);
  };

  const closeProject = () => {
    setProject(null);
    setTimeout(() => {
      document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
    }, 20);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".section, .contact-section, .footer, .project-cta"
      )
    );

    elements.forEach((element) => element.classList.add("reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [project]);

  return (
    <>
      <Header onNavigateHome={() => setProject(null)} />
      {project ? (
        <ProjectDetail
          project={project}
          close={closeProject}
          openProject={openProject}
        />
      ) : (
        <main>
          <Hero />
          <Services />
          <Projects openProject={openProject} />
          <About />
          <Testimonials />
          <Contact />
        </main>
      )}
      <Footer />
      <FloatingWhatsApp />
      <ScrollToTop />
    </>
  );
}
