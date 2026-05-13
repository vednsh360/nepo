export function AboutSection() {
  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="flex items-center gap-6 mb-16">
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">01</span>
            <div className="h-px flex-1 bg-foreground/10" />
            <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">About</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column - Main Content */}
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-sans font-medium tracking-tight leading-tight">
                Building digital
                <br />
                <span className="text-muted-foreground">products with purpose</span>
              </h2>

              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  I&apos;m a developer and designer with over 8 years of experience creating 
                  digital products that balance form and function. My approach combines 
                  technical precision with artistic sensibility.
                </p>
                <p>
                  Currently focused on building scalable web applications, design systems, 
                  and interactive experiences that push the boundaries of what&apos;s possible 
                  in the browser.
                </p>
              </div>
            </div>

            {/* Right Column - Stats & Details */}
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: "8+", label: "Years Experience" },
                  { value: "50+", label: "Projects Completed" },
                  { value: "30+", label: "Happy Clients" },
                  { value: "15", label: "Awards Received" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-6 rounded-2xl border border-foreground/10 bg-card"
                  >
                    <div className="text-3xl font-sans font-medium mb-2">{stat.value}</div>
                    <div className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Current Status */}
              <div className="p-6 rounded-2xl border border-foreground/10 bg-card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-2 h-2 rounded-full bg-foreground animate-pulse" />
                  <span className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
                    Currently
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Open to freelance opportunities and interesting collaborations. 
                  Available for projects starting Q2 2024.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
