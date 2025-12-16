export function BlogHero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 scroll-fade-in">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight">
          Thoughts, <span className="text-accent">Ideas</span> & <span className="text-accent">Articles</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-4 text-balance max-w-2xl mx-auto">
          A space where I share my perspective on technology, innovation, life, 
          and the ideas that shape my thinking.
        </p>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          From technical deep-dives to personal reflections, explore the thoughts 
          and experiences that drive my work and worldview.
        </p>
      </div>
    </section>
  )
}

