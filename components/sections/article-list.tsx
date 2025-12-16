type Article = {
  title: string
  excerpt: string
  date: string
  category: string
  readTime: string
  slug: string
}

const articles: Article[] = [
  {
    title: "Building in the Age of AI: Embracing Automation",
    excerpt:
      "How AI tools are transforming the way we build products and what it means for developers who want to stay ahead of the curve.",
    date: "2024-01-15",
    category: "Technology",
    readTime: "5 min read",
    slug: "building-age-of-ai",
  },
  {
    title: "The Philosophy of DeFi: Decentralizing Finance",
    excerpt:
      "My thoughts on why decentralized finance matters, the challenges we face, and the future of money on blockchain networks.",
    date: "2024-01-10",
    category: "Blockchain",
    readTime: "7 min read",
    slug: "philosophy-of-defi",
  },
  {
    title: "Life as a Builder: Beyond Just Code",
    excerpt:
      "Reflections on what it means to be a builder in the modern world, the importance of community, and creating meaningful impact.",
    date: "2024-01-05",
    category: "Personal",
    readTime: "4 min read",
    slug: "life-as-builder",
  },
  {
    title: "Web3 Integration: Making Blockchain Accessible",
    excerpt:
      "Exploring how we can make blockchain technology more accessible to everyday users through better UX and thoughtful design.",
    date: "2023-12-28",
    category: "Technology",
    readTime: "6 min read",
    slug: "web3-integration",
  },
  {
    title: "Innovation Through Constraints",
    excerpt:
      "How limitations and constraints often lead to the most creative solutions and breakthrough innovations in product development.",
    date: "2023-12-20",
    category: "Product",
    readTime: "5 min read",
    slug: "innovation-constraints",
  },
  {
    title: "The Future of Work: Remote, Async, and Human",
    excerpt:
      "My perspective on how remote work and asynchronous communication are reshaping how we collaborate and build together.",
    date: "2023-12-15",
    category: "Career",
    readTime: "6 min read",
    slug: "future-of-work",
  },
]

export function ArticleList() {
  return (
    <section className="py-24 bg-card/30 scroll-fade-in">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Recent Articles</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore my thoughts, ideas, and perspectives on technology, life, and building meaningful products.
          </p>
        </div>

        <div className="space-y-8">
          {articles.map((article, idx) => (
            <article
              key={idx}
              className="group p-8 bg-background border border-border rounded-lg hover:border-accent transition-all scroll-fade-in cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full font-medium">
                      {article.category}
                    </span>
                    <span className="text-sm text-muted-foreground">{article.readTime}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">{article.excerpt}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <time dateTime={article.date}>
                      {new Date(article.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <span className="text-accent group-hover:translate-x-2 transition-transform inline-block">
                    →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">More articles coming soon...</p>
        </div>
      </div>
    </section>
  )
}

