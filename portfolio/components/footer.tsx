export function Footer() {
  return (
    <footer className="py-12 border-t border-foreground/10">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Copyright */}
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full border border-foreground flex items-center justify-center">
                <span className="font-mono text-xs font-bold">P</span>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                © 2024 Portfolio. All rights reserved.
              </span>
            </div>

            {/* Back to Top */}
            <a
              href="#home"
              className="group flex items-center gap-2 font-mono text-xs tracking-wide text-muted-foreground hover:text-foreground transition-colors"
            >
              Back to Top
              <svg className="w-4 h-4 transition-transform group-hover:-translate-y-1" viewBox="0 0 16 16" fill="none">
                <path d="M8 12V4M8 4L4 8M8 4L12 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
