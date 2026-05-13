"use client"

import { useEffect, useRef } from "react"

export function HeroSection() {
  const circleRef = useRef<SVGCircleElement>(null)
  const lineRef = useRef<SVGLineElement>(null)

  useEffect(() => {
    const circle = circleRef.current
    const line = lineRef.current
    if (!circle || !line) return

    let animationId: number
    let time = 0

    const animate = () => {
      time += 0.01
      const scale = 1 + Math.sin(time) * 0.05
      circle.setAttribute("r", String(80 * scale))
      
      const lineY = 100 + Math.sin(time * 1.5) * 20
      line.setAttribute("y1", String(lineY))
      line.setAttribute("y2", String(lineY + 100))

      animationId = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24 pb-16">
      {/* Geometric Background Elements */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle
          ref={circleRef}
          cx="900"
          cy="200"
          r="80"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          className="text-foreground/10"
        />
        <circle
          cx="150"
          cy="600"
          r="120"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          className="text-foreground/10"
        />
        <line
          ref={lineRef}
          x1="1100"
          y1="100"
          x2="1100"
          y2="200"
          stroke="currentColor"
          strokeWidth="1"
          className="text-foreground/15"
        />
        <line
          x1="100"
          y1="300"
          x2="100"
          y2="500"
          stroke="currentColor"
          strokeWidth="1"
          className="text-foreground/15"
        />
        {/* Grid pattern */}
        <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-foreground/5" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Metadata */}
          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Portfolio 2024</span>
            <div className="h-px w-16 bg-foreground/20" />
            <span className="font-mono text-xs tracking-widest text-muted-foreground">Based in Tokyo</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-sans font-medium tracking-tight leading-[0.9] mb-8">
            Creative
            <br />
            <span className="text-muted-foreground">Developer</span>
            <br />
            <span className="inline-flex items-center gap-4">
              & Designer
              <svg className="w-12 h-12 md:w-16 md:h-16" viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="1" className="text-foreground/30" />
                <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="1" className="text-foreground/20" />
                <circle cx="32" cy="32" r="10" fill="currentColor" className="text-foreground" />
              </svg>
            </span>
          </h1>

          {/* Bio */}
          <p className="text-lg md:text-xl font-sans text-muted-foreground max-w-xl leading-relaxed mb-12">
            Crafting digital experiences at the intersection of code and design. 
            Focused on creating minimal, functional, and aesthetically refined interfaces.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 border border-foreground rounded-full font-mono text-sm tracking-wide hover:bg-foreground hover:text-background transition-all duration-300"
            >
              View Projects
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 font-mono text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-foreground/40 to-transparent" />
      </div>
    </section>
  )
}
