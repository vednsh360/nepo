"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const projects = [
  {
    id: 1,
    title: "Lumina Design System",
    category: "Design System",
    year: "2024",
    description: "A comprehensive design system built for scale, featuring 200+ components and extensive documentation.",
    tags: ["React", "TypeScript", "Storybook"],
  },
  {
    id: 2,
    title: "Velocity Dashboard",
    category: "Web Application",
    year: "2024",
    description: "Real-time analytics dashboard with advanced data visualization and collaborative features.",
    tags: ["Next.js", "D3.js", "WebSocket"],
  },
  {
    id: 3,
    title: "Ethereal Commerce",
    category: "E-Commerce",
    year: "2023",
    description: "Minimal e-commerce platform focused on premium brands with custom checkout experience.",
    tags: ["Next.js", "Stripe", "Sanity"],
  },
  {
    id: 4,
    title: "Meridian Studio",
    category: "Portfolio",
    year: "2023",
    description: "Award-winning portfolio for a creative agency featuring immersive scroll animations.",
    tags: ["GSAP", "Three.js", "Framer"],
  },
]

export function ProjectsSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="flex items-center gap-6 mb-16">
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">02</span>
            <div className="h-px flex-1 bg-foreground/10" />
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Projects</span>
          </div>

          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-sans font-medium tracking-tight">
              Selected Work
            </h2>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <article
                key={project.id}
                className={cn(
                  "group relative p-8 rounded-3xl border border-foreground/10 bg-card transition-all duration-500",
                  hoveredId === project.id ? "border-foreground/30 -translate-y-1" : "",
                  hoveredId !== null && hoveredId !== project.id ? "opacity-50" : ""
                )}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Project Thumbnail - Wireframe Style */}
                <div className="aspect-[4/3] rounded-2xl border border-foreground/10 bg-secondary/50 mb-6 overflow-hidden relative">
                  <svg
                    className="absolute inset-0 w-full h-full"
                    viewBox="0 0 400 300"
                    preserveAspectRatio="xMidYMid slice"
                  >
                    {/* Wireframe Elements */}
                    <rect x="20" y="20" width="360" height="40" rx="4" fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground/20" />
                    <rect x="20" y="80" width="200" height="120" rx="4" fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground/15" />
                    <rect x="240" y="80" width="140" height="55" rx="4" fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground/15" />
                    <rect x="240" y="145" width="140" height="55" rx="4" fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground/15" />
                    <rect x="20" y="220" width="100" height="30" rx="15" fill="currentColor" className="text-foreground/10" />
                    <rect x="130" y="220" width="100" height="30" rx="15" fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground/15" />
                    <circle cx="350" cy="235" r="15" fill="none" stroke="currentColor" strokeWidth="1" className="text-foreground/20" />
                  </svg>
                </div>

                {/* Project Meta */}
                <div className="flex items-center gap-4 mb-4">
                  <span className="font-mono text-xs tracking-wide text-muted-foreground">{project.category}</span>
                  <div className="h-px w-4 bg-foreground/20" />
                  <span className="font-mono text-xs tracking-wide text-muted-foreground">{project.year}</span>
                </div>

                {/* Project Title */}
                <h3 className="text-2xl font-sans font-medium mb-3 group-hover:text-foreground transition-colors">
                  {project.title}
                </h3>

                {/* Project Description */}
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-mono tracking-wide border border-foreground/10 rounded-full text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover Arrow */}
                <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </article>
            ))}
          </div>

          {/* View All Link */}
          <div className="mt-12 text-center">
            <a
              href="#"
              className="inline-flex items-center gap-2 font-mono text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors"
            >
              View All Projects
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
