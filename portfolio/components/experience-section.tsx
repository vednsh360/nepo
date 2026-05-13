const experiences = [
  {
    period: "2022 — Present",
    role: "Senior Frontend Developer",
    company: "Studio Noir",
    location: "Remote",
    description: "Leading frontend architecture and design system development for high-profile clients across fashion, tech, and media industries.",
    highlights: ["Design Systems", "Team Lead", "React", "TypeScript"],
  },
  {
    period: "2020 — 2022",
    role: "Creative Developer",
    company: "Artifact Labs",
    location: "San Francisco",
    description: "Developed interactive web experiences and creative campaigns for global brands, focusing on performance and accessibility.",
    highlights: ["WebGL", "Animation", "Creative Coding"],
  },
  {
    period: "2018 — 2020",
    role: "Full Stack Developer",
    company: "Minimal Studio",
    location: "New York",
    description: "Built scalable web applications and e-commerce platforms, collaborating closely with design teams to deliver pixel-perfect implementations.",
    highlights: ["Node.js", "PostgreSQL", "E-commerce"],
  },
  {
    period: "2016 — 2018",
    role: "Frontend Developer",
    company: "Digital Foundry",
    location: "London",
    description: "Started my professional journey building responsive websites and learning the fundamentals of modern web development.",
    highlights: ["JavaScript", "CSS", "Responsive Design"],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="flex items-center gap-6 mb-16">
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">04</span>
            <div className="h-px flex-1 bg-foreground/10" />
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Experience</span>
          </div>

          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-sans font-medium tracking-tight">
              Career Timeline
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-32 top-0 bottom-0 w-px bg-foreground/10" />

            {/* Experience Items */}
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className="relative grid md:grid-cols-[8rem_1fr] gap-8">
                  {/* Period */}
                  <div className="md:text-right">
                    <span className="font-mono text-xs tracking-wide text-muted-foreground">
                      {exp.period}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="relative pl-8 md:pl-12">
                    {/* Timeline Dot */}
                    <div className="absolute left-0 md:-left-[1.5rem] top-1 w-3 h-3 rounded-full border-2 border-foreground bg-background" />

                    {/* Card */}
                    <div className="p-8 rounded-3xl border border-foreground/10 bg-card hover:border-foreground/20 transition-all duration-300">
                      {/* Header */}
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-xl font-sans font-medium mb-1">{exp.role}</h3>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <span className="text-sm">{exp.company}</span>
                            <span className="text-foreground/20">·</span>
                            <span className="font-mono text-xs">{exp.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Highlights */}
                      <div className="flex flex-wrap gap-2">
                        {exp.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="px-3 py-1 text-xs font-mono tracking-wide border border-foreground/10 rounded-full text-muted-foreground"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Resume Download */}
          <div className="mt-16 text-center">
            <a
              href="#"
              className="inline-flex items-center gap-3 px-6 py-3 border border-foreground rounded-full font-mono text-sm tracking-wide hover:bg-foreground hover:text-background transition-all duration-300"
            >
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                <path d="M8 2V10M8 10L5 7M8 10L11 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 12V13C2 13.5523 2.44772 14 3 14H13C13.5523 14 14 13.5523 14 13V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
