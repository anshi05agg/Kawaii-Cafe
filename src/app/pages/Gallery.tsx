import { useState } from "react";
import Masonry from "react-responsive-masonry";

const galleryImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1598564506812-55cc8937d682?w=800&q=80",
    title: "Pink Cupcake",
    category: "Desserts",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1708572727896-117b5ea25a86?w=800&q=80",
    title: "Matcha Latte",
    category: "Beverages",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1600383708782-42a91f5ac449?w=800&q=80",
    title: "Strawberry Cake",
    category: "Desserts",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1724776756197-7adf0e303f96?w=800&q=80",
    title: "Latte Art",
    category: "Beverages",
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1641328697366-97cb23845100?w=800&q=80",
    title: "Café Interior",
    category: "Atmosphere",
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1681589211919-4d74ed4871c1?w=800&q=80",
    title: "Macarons",
    category: "Desserts",
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1708094101425-d95b0c590fdb?w=800&q=80",
    title: "Cozy Corner",
    category: "Atmosphere",
  },
  {
    id: 8,
    url: "https://images.unsplash.com/photo-1675125530520-cbd142b630b0?w=800&q=80",
    title: "Fresh Croissants",
    category: "Snacks",
  },
  {
    id: 9,
    url: "https://images.unsplash.com/photo-1721277016120-1e2028c38c2b?w=800&q=80",
    title: "Barista at Work",
    category: "Behind the Scenes",
  },
  {
    id: 10,
    url: "https://images.unsplash.com/photo-1714385905983-6f8e06fffae1?w=800&q=80",
    title: "Tiramisu",
    category: "Desserts",
  },
  {
    id: 11,
    url: "https://images.unsplash.com/photo-1756969608811-4664973c92f5?w=800&q=80",
    title: "Bubble Tea",
    category: "Beverages",
  },
  {
    id: 12,
    url: "https://images.unsplash.com/photo-1691052155048-b7993c82b837?w=800&q=80",
    title: "Pastry Chef",
    category: "Behind the Scenes",
  },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(
    null
  );

  return (
    <div className="min-h-screen py-12 bg-gradient-to-b from-background via-primary/5 to-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-['Pacifico'] mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent pb-2 leading-relaxed">
            Gallery
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Moments of sweetness captured at Kawaii Café
          </p>
        </div>

        {/* Masonry Gallery */}
        <Masonry columnsCount={3} gutter="1.5rem">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="group relative overflow-hidden rounded-3xl cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-auto group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1">
                    {image.title}
                  </h3>
                  <p className="text-white/80 text-sm">{image.category}</p>
                </div>
              </div>
            </div>
          ))}
        </Masonry>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-6xl w-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-primary transition-colors text-4xl"
                aria-label="Close"
              >
                ×
              </button>
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="w-full h-auto rounded-3xl"
              />
              <div className="mt-4 text-center">
                <h3 className="text-white text-2xl font-['Pacifico'] mb-2">
                  {selectedImage.title}
                </h3>
                <p className="text-white/70">{selectedImage.category}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
