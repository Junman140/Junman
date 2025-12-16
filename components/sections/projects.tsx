const projects = [
  {
    title: "Fiat On-Ramp Platform",
    description:
      "A secure platform for converting fiat currency to crypto with support for multiple payment methods and instant settlements.",
    tech: ["Next.js", "Stripe", "Blockchain", "React"],
    link: "#",
    year: "2024",
    image: "/fintech-payment-dashboard.jpg",
  },
  {
    title: "DApp Marketplace",
    description:
      "Decentralized marketplace for discovering and trading digital assets with integrated smart contracts and escrow services.",
    tech: ["Web3", "Solidity", "TypeScript", "Tailwind"],
    link: "#",
    year: "2024",
    image: "/blockchain-marketplace-interface.jpg",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Real-time analytics platform for tracking user behavior, performance metrics, and business KPIs with interactive visualizations.",
    tech: ["Next.js", "PostgreSQL", "D3.js", "TypeScript"],
    link: "#",
    year: "2023",
    image: "/data-analytics-dashboard.jpg",
  },
  {
    title: "API SDK",
    description:
      "Comprehensive TypeScript SDK for seamless integration with complex blockchain networks, featuring type safety and excellent DX.",
    tech: ["TypeScript", "Node.js", "Testing", "Documentation"],
    link: "#",
    year: "2023",
    image: "/code-library-documentation.jpg",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 scroll-fade-in">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16 text-balance">Featured Projects</h2>
        <div className="space-y-8">
          {projects.map((project, idx) => (
            <a
              key={project.title}
              href={project.link}
              className="group block overflow-hidden bg-card border border-border rounded-lg hover:border-accent transition-all hover:shadow-lg scroll-fade-in"
            >
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-1 overflow-hidden h-64 md:h-auto">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="md:col-span-2 p-8 flex flex-col justify-center">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-2xl font-bold group-hover:text-accent transition-colors">{project.title}</h3>
                      <p className="text-muted-foreground mt-2 text-balance">{project.description}</p>
                    </div>
                    <span className="text-sm text-muted-foreground whitespace-nowrap ml-4">{project.year}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-6">
                    {project.tech.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
