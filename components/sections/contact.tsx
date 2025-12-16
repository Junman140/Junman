export function Contact() {
  return (
    <section id="contact" className="py-24 bg-card/30 scroll-fade-in">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-6 text-balance">Let's Work Together</h2>
        <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto">
          I'm always interested in hearing about new projects and opportunities. Feel free to reach out.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
          <a
            href="mailto:Junmanpi@gmail.com"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
          >
            Send me an Email
          </a>
          <a
            href="https://github.com/Junman140"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 border border-border rounded-lg hover:bg-card transition-colors font-medium"
          >
            GitHub
          </a>
        </div>
        <div className="flex flex-wrap gap-6 justify-center text-muted-foreground">
          <a href="https://twitter.com" className="hover:text-accent transition-colors">
            Twitter
          </a>
          <a href="https://linkedin.com" className="hover:text-accent transition-colors">
            LinkedIn
          </a>
          <a href="https://github.com/Junman140" className="hover:text-accent transition-colors">
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
