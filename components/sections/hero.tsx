export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 scroll-fade-in">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <div className="mb-8 inline-block scroll-scale">
          <img
            src="./images/portrait.jpg"
            alt="Profile"
            className="w-28 h-28 rounded-full border-2 border-accent/30 object-cover"
          />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight">
          Hi, I'm <span className="text-accent">Junman</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-4 text-balance">Developer at Mapofpi & Co-Founder at Zyrachains,Provenalabs and Dappify</p>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          Building DeFi on Pi Network. Full-stack developer passionate about blockchain, Web3, and creating
          meaningful digital experiences.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="#projects"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
          >
            See My Work
          </a>
          <a
            href="/personal"
            className="px-8 py-3 border border-border rounded-lg hover:bg-card transition-colors font-medium"
          >
            My Story
          </a>
          {/* <a
            href="/blog"
            className="px-8 py-3 border border-border rounded-lg hover:bg-card transition-colors font-medium"
          >
            Read Articles
          </a> */}
        </div>
      </div>
    </section>
  )
}
