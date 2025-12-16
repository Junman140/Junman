export function PhotoGallery() {
  const galleryPhotos = [
    { image: "./images/1.jpg", alt: "Memorable Moment", category: "Life" },
    { image: "./images/2.jpg", alt: "Adventure", category: "Travel" },
    { image: "./images/3.jpg", alt: "Creative Work", category: "Work" },
    { image: "./images/mary.jpg", alt: "Nature", category: "Life" },
    { image: "./images/mary2.jpg", alt: "Innovation", category: "Work" },
    { image: "./images/school.jpg", alt: "Experience", category: "Travel" },
    { image: "./images/stage2.jpg", alt: "Learning", category: "Work" },
    { image: "./images/stage3.jpg", alt: "Celebration", category: "Life" },
    { image: "./images/sit.jpg", alt: "Journey", category: "Travel" },
  ]

  return (
    <section className="py-24 scroll-fade-in">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Photo Gallery</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A visual journey through the moments, experiences, and memories that define my life 
            beyond the screen and code.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryPhotos.map((photo, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-lg border border-border/50 aspect-square cursor-pointer hover:border-accent transition-all scroll-fade-in"
            >
              <img
                src={photo.image || "/stage.jpg"}
                alt={photo.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <p className="font-semibold">{photo.alt}</p>
                  <p className="text-sm text-white/80">{photo.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

