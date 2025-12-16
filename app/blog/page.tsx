import { Navigation } from "@/components/navigation"
import { BlogHero } from "@/components/sections/blog-hero"
import { ArticleList } from "@/components/sections/article-list"

export const metadata = {
  title: "Blog - Thoughts & Articles",
  description: "Sharing my ideology, thoughts, and articles on technology, life, and innovation",
}

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <BlogHero />
        <ArticleList />
      </main>
    </div>
  )
}
