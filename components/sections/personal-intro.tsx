export function PersonalIntro() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 scroll-fade-in">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <div className="mb-8 inline-block scroll-scale">
          <img
            src="./images/portrait.jpg"
            alt="Personal Photo"
            className="w-32 h-32 rounded-full border-2 border-accent/30 object-cover"
          />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight">
          Beyond the <span className="text-accent">Code</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-4 text-balance max-w-2xl mx-auto">
          Welcome to my personal space - where you'll discover the person behind the developer, 
          the stories that shape me, and the moments that matter most.
        </p>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          Here you'll find glimpses into my family life, friendships, adventures, and the things 
          that bring me joy outside of building amazing products.
        </p>
      </div>
    </section>
  )
}
