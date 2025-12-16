import { Navigation } from "@/components/navigation"
import { PersonalIntro } from "@/components/sections/personal-intro"
import { FamilyFriends } from "@/components/sections/family-friends"
import { PhotoGallery } from "@/components/sections/photo-gallery"

export const metadata = {
  title: "Personal - Life & Gallery",
  description: "Get to know me through my personal life, family, friends, and memorable moments",
}

export default function PersonalPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <PersonalIntro />
        <FamilyFriends />
        <PhotoGallery />
      </main>
    </div>
  )
}
