import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryImage {
  id: string;
  url: string;
  alt: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: "1",
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663487029535/WQM8CGFhJtNf9s2ijEQzNg/bahia-hero-tacos-K3UnSkiifHfQ5jcXiD2Xk3.webp",
    alt: "Tacos Bahia délicieux"
  },
  {
    id: "2",
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663487029535/WQM8CGFhJtNf9s2ijEQzNg/bahia-panini-hero-N6Smrz29Dg3Lo2AAfg6t5J.webp",
    alt: "Panini Bahia savoureux"
  },
  {
    id: "3",
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663487029535/WQM8CGFhJtNf9s2ijEQzNg/bahia-restaurant-ambiance-NtTMUXyrX7VR74qxzw3Gfs.webp",
    alt: "Ambiance du restaurant"
  },
  {
    id: "4",
    url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663487029535/WQM8CGFhJtNf9s2ijEQzNg/bahia-food-collage-DPVt6jghudXyWYJfYyP3ia.webp",
    alt: "Collage de nos spécialités"
  }
];

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [autoPlay]);

  const goToPrevious = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
    setAutoPlay(false);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
    setAutoPlay(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setAutoPlay(false);
  };

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Galerie <span className="text-orange-500">Photos</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez nos délicieux plats et l'ambiance chaleureuse de notre restaurant
          </p>
        </div>

        {/* Main Carousel */}
        <div className="relative w-full h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
          {/* Images */}
          <div className="relative w-full h-full">
            {galleryImages.map((image, index) => (
              <div
                key={image.id}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  index === currentIndex ? "opacity-100" : "opacity-0"
                }`}
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-900 p-2 rounded-full transition-all transform hover:scale-110"
            aria-label="Image précédente"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-900 p-2 rounded-full transition-all transform hover:scale-110"
            aria-label="Image suivante"
          >
            <ChevronRight size={24} />
          </button>

          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm font-semibold">
            {currentIndex + 1} / {galleryImages.length}
          </div>
        </div>

        {/* Thumbnail Navigation */}
        <div className="flex gap-4 mt-8 justify-center flex-wrap">
          {galleryImages.map((image, index) => (
            <button
              key={image.id}
              onClick={() => goToSlide(index)}
              className={`relative w-20 h-20 rounded-lg overflow-hidden transition-all transform hover:scale-110 ${
                index === currentIndex
                  ? "ring-4 ring-orange-500 scale-110"
                  : "opacity-60 hover:opacity-100"
              }`}
              aria-label={`Aller à ${image.alt}`}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>

        {/* Social Links */}
        <div className="mt-16 bg-gray-50 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">
            Suivez-nous sur les Réseaux Sociaux
          </h3>
          <div className="flex gap-6 justify-center flex-wrap">
            <a
              href="https://www.facebook.com/bahiatacos/?locale=fr_FR"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </a>
            <a
              href="https://www.instagram.com/restaurant__bahia/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22.5C6.201 22.5 1.5 17.799 1.5 12S6.201 1.5 12 1.5 22.5 6.201 22.5 12 17.799 22.5 12 22.5zm3.5-10.5c0 1.933-1.567 3.5-3.5 3.5S8.5 13.933 8.5 12 10.067 8.5 12 8.5s3.5 1.567 3.5 3.5zm1.5 0c0-2.485-2.015-4.5-4.5-4.5s-4.5 2.015-4.5 4.5 2.015 4.5 4.5 4.5 4.5-2.015 4.5-4.5zm1.5-5c0 .828-.672 1.5-1.5 1.5s-1.5-.672-1.5-1.5.672-1.5 1.5-1.5 1.5.672 1.5 1.5z"/>
              </svg>
              Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
