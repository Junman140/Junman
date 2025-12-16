export function About() {
  return (
    <section id="about" className="py-24 bg-card/30 scroll-fade-in">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="scroll-scale">
            <img
              src="/developer-workspace-setup.jpg"
              alt="Workspace"
              className="rounded-lg border border-border/50 object-cover w-full"
            />
          </div>
          <div>
            <h2 className="text-4xl font-bold mb-6">About Me</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              I'm a developer and Builder with a passion for building products that make an impact and influence a generation. With experience
              across full-stack development, blockchain technologies, and cloud infrastructure, I focus on creating
              scalable solutions that works but also solutions that can integrate into your daily life and making you see a need for it.
            </p>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              My expertise spans from frontend design and React to backend systems with Node.js, databases, and DevOps.
              I'm particularly interested in DeFi,
              Web3 technologies, and building tools that empower developers.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When I'm not coding, I enjoy exploring new technologies, contributing to open source, integrating useful Ai tools into my workflow
              and sharing
              knowledge with the developer community.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="p-4 bg-background rounded-lg border border-border">
                <div className="text-2xl font-bold text-accent">3+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="p-4 bg-background rounded-lg border border-border">
                <div className="text-2xl font-bold text-accent">60+</div>
                <div className="text-sm text-muted-foreground">Projects Built</div>
              </div>
              <div className="p-4 bg-background rounded-lg border border-border">
                <div className="text-2xl font-bold text-accent">100%</div>
                <div className="text-sm text-muted-foreground">Dedicated</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
