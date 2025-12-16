const skillCategories = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "Framer Motion"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs", "GraphQL"],
  },
  {
    category: "Blockchain",
    skills: ["Web3.js", "Ethers.js", "Solidity", "Smart Contracts", "Stellar", "DeFi"],
  },
  {
    category: "Tools & DevOps",
    skills: ["Git", "Docker", "AWS", "Vercel", "CI/CD", "Testing"],
  },
]

export function Skills() {
  return (
    <section className="py-24 bg-card/30 scroll-fade-in">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-16">Skills & Expertise</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.category}
              className="p-8 bg-background rounded-lg border border-border scroll-scale hover:border-accent transition-colors"
            >
              <h3 className="text-lg font-bold text-accent mb-6">{category.category}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-card border border-border rounded-lg text-sm font-medium hover:border-accent transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
