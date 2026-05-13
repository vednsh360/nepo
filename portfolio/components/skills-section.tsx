"use client"

import { cn } from "@/lib/utils"

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Framer Motion", level: 85 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "PostgreSQL", level: 80 },
      { name: "GraphQL", level: 75 },
      { name: "AWS", level: 70 },
    ],
  },
  {
    title: "Design",
    skills: [
      { name: "Figma", level: 90 },
      { name: "UI/UX Design", level: 85 },
      { name: "Design Systems", level: 90 },
      { name: "Prototyping", level: 80 },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "CI/CD", level: 80 },
      { name: "Testing", level: 75 },
      { name: "Performance", level: 85 },
    ],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-32 relative">
      {/* Blueprint Grid Background */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <pattern id="blueprint" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-foreground/10" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#blueprint)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="flex items-center gap-6 mb-16">
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">03</span>
            <div className="h-px flex-1 bg-foreground/10" />
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Skills</span>
          </div>

          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-sans font-medium tracking-tight mb-4">
              Technical Blueprint
            </h2>
            <p className="text-muted-foreground max-w-xl">
              A comprehensive overview of my technical capabilities and areas of expertise.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="group p-8 rounded-3xl border border-foreground/10 bg-card hover:border-foreground/20 transition-all duration-300"
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-3 h-3 rounded-full border border-foreground" />
                  <h3 className="font-mono text-sm tracking-widest uppercase">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-6">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">{skill.name}</span>
                        <span className="font-mono text-xs text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-px bg-foreground/10 relative overflow-hidden">
                        <div
                          className={cn(
                            "absolute inset-y-0 left-0 bg-foreground transition-all duration-700 ease-out"
                          )}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Additional Skills Tags */}
          <div className="mt-12 p-8 rounded-3xl border border-foreground/10 bg-card">
            <h4 className="font-mono text-xs tracking-widest uppercase text-muted-foreground mb-6">
              Also Proficient In
            </h4>
            <div className="flex flex-wrap gap-3">
              {[
                "Three.js", "GSAP", "Redux", "Prisma", "Docker", "Vercel",
                "Storybook", "Jest", "Cypress", "Webpack", "Vite", "REST APIs"
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 text-sm font-mono border border-foreground/10 rounded-full hover:border-foreground/30 hover:bg-secondary/50 transition-all duration-300 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
