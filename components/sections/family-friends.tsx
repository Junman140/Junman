export function FamilyFriends() {
  const familyPhotos = [
    {
      image: "./images/mary2.jpg",
      caption: "Family Gathering",
      description: "Precious moments with loved ones",
    },
    {
      image: "./images/mary.jpg",
      caption: "Celebration",
      description: "Making memories together",
    },
    {
      image: "./images/mary3.jpg",
      caption: "Together",
      description: "The people who matter most",
    },
  ]

  const friendsPhotos = [
    {
      image: "./images/church.jpg",
      caption: "Adventures",
      description: "Exploring the world with friends",
    },
    {
      image: "./images/church.jpg",
      caption: "Laughs & Memories",
      description: "Unforgettable moments",
    },
    {
      image: "./images/stage3.jpg",
      caption: "Friendship",
      description: "The bonds that inspire",
    },
  ]

  return (
    <section className="py-24 bg-card/30 scroll-fade-in">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Family & Friends</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            The people who shape who I am, support my journey, and fill my life with love, laughter, and inspiration.
          </p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-accent">Family</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {familyPhotos.map((photo, idx) => (
              <div key={idx} className="group scroll-fade-in">
                <div className="overflow-hidden rounded-lg border border-border/50 mb-3">
                  <img
                    src={photo.image || "/placeholder.svg"}
                    alt={photo.caption}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="font-semibold mb-1">{photo.caption}</h4>
                <p className="text-sm text-muted-foreground">{photo.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-8 text-accent">Friends</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {friendsPhotos.map((photo, idx) => (
              <div key={idx} className="group scroll-fade-in">
                <div className="overflow-hidden rounded-lg border border-border/50 mb-3">
                  <img
                    src={photo.image || "/placeholder.svg"}
                    alt={photo.caption}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="font-semibold mb-1">{photo.caption}</h4>
                <p className="text-sm text-muted-foreground">{photo.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
