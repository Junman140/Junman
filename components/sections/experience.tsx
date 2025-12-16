const experiences = [
  {
    role: "Senior Developer & Founder",
    company: "fupi.work",
    period: "2023 — Present",
    description: "Building DeFi solutions and blockchain infrastructure on Pi Network and Stellar.",
  },
  {
    role: "Full-Stack Engineer",
    company: "Tech Startup",
    period: "2021 — 2023",
    description: "Led development of customer-facing applications and backend systems serving 100k+ users.",
  },
  {
    role: "Frontend Developer",
    company: "Digital Agency",
    period: "2020 — 2021",
    description: "Created responsive web applications and design systems for enterprise clients.",
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-24 scroll-fade-in">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16">Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <div key={exp.company} className="relative scroll-fade-in">
              {idx !== experiences.length - 1 && <div className="absolute left-6 top-12 w-0.5 h-24 bg-border" />}
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center border border-accent/20">
                    <div className="w-3 h-3 bg-accent rounded-full" />
                  </div>
                </div>
                <div className="flex-1 p-4 bg-card/50 rounded-lg border border-border/50 hover:border-accent/50 transition-colors">
                  <h3 className="text-lg font-bold">{exp.role}</h3>
                  <p className="text-accent font-medium text-sm mt-1">{exp.company}</p>
                  <p className="text-muted-foreground text-sm mt-1">{exp.period}</p>
                  <p className="text-muted-foreground mt-3">{exp.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
