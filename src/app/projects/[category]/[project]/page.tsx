"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProjectDetail } from "@/components/ProjectDetail";
import { projects } from "@/data/portfolioData";
import { toSlug } from "@/components/Projects";
import { ScrollToTop, FloatingWhatsApp } from "@/components/FloatingActions";

export default function ProjectPage() {
  const params = useParams<{ category: string; project: string }>();
  const router = useRouter();
  const project = projects.find((item) => toSlug(item.category) === params.category && toSlug(item.title) === params.project);
  return <>
    <Header />
    {project ? <ProjectDetail project={project} close={() => router.push(`/projects/${params.category}`)} /> :
      <main className="section container"><p>Project not found.</p><Link href="/#work">Back to Our Projects</Link></main>}
    <Footer /><FloatingWhatsApp /><ScrollToTop />
  </>;
}
