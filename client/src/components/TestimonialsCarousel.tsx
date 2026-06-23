import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Testimonial {
  id: string;
  author: string;
  text: string;
  rating: number;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    author: "Rapide",
    text: "Service très rapide et efficace!",
    rating: 5,
    avatar: "👨‍💼"
  },
  {
    id: "2",
    author: "Client Satisfait",
    text: "Le meilleur endroit pour être 🥰... J'ai adoré l'accueil, une jeune femme très polie et un manager dynamique. Nous avons besoin de ce type de service à la clientèle à Dakar. Grâce à toute l'équipe... continuez 👍🏼",
    rating: 5,
    avatar: "👩‍💼"
  },
  {
    id: "3",
    author: "Client Régulier",
    text: "J'y ai mangé plusieurs plats pendant mon séjour, tous très bons. Le personnel est également sympathique, contrairement à leurs voisins de l'autre côté de la rue. Je le recommande.",
    rating: 5,
    avatar: "👨‍🍳"
  },
  {
    id: "4",
    author: "Excellent Service",
    text: "Qualité exceptionnelle et service impeccable. Les plats sont délicieux et les prix sont très compétitifs.",
    rating: 5,
    avatar: "👩‍🎓"
  },
  {
    id: "5",
    author: "Très Recommandé",
    text: "Bahia Fast Food est devenu mon restaurant préféré à Dakar. Les tacos sont authentiques et savoureux!",
    rating: 5,
    avatar: "🧑‍💼"
  }
];

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const getVisibleTestimonials = () => {
    const itemsPerView = window.innerWidth < 768 ? 1 : 3;
    const visible = [];
    for (let i = 0; i < itemsPerView; i++) {
      visible.push(testimonials[(currentIndex + i) % testimonials.length]);
    }
    return visible;
  };

  return (
    <section className="py-20 bg-gradient-to-r from-orange-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Ce que nos <span className="text-orange-500">Clients</span> disent
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez les avis de nos clients satisfaits
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {getVisibleTestimonials().map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-orange-500"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="fill-orange-500 text-orange-500"
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-gray-700 mb-6 line-clamp-4">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{testimonial.avatar}</span>
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.author}</p>
                    <p className="text-sm text-orange-500">⭐ 4.0/5</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={goToPrevious}
              className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full transition-all transform hover:scale-110 shadow-lg"
              aria-label="Avis précédent"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? "bg-orange-500 w-8"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Aller à l'avis ${index + 1}`}
                ></button>
              ))}
            </div>

            <button
              onClick={goToNext}
              className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full transition-all transform hover:scale-110 shadow-lg"
              aria-label="Avis suivant"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Counter */}
          <div className="text-center mt-8 text-gray-600">
            <p>
              Avis {currentIndex + 1} sur {testimonials.length}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
