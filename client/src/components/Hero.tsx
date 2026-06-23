import { Button } from "@/components/ui/button";
import { imageUrls } from "@/image-urls";

export default function Hero() {
  const handleOrder = () => {
    window.location.href = '/livraison';
  };

  const handleMenu = () => {
    window.location.href = '/menu';
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={imageUrls.heroTacos.compressed}
          alt="Tacos Bahia"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 py-20">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Les Meilleurs <span className="text-orange-500">Tacos</span> de Dakar
          </h1>
          
          <p className="text-xl text-gray-100 mb-8 leading-relaxed">
            Découvrez l'authenticité et la saveur avec nos tacos et paninis préparés avec passion. Des ingrédients frais, des recettes uniques, une expérience inoubliable.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={handleOrder}
              className="bg-orange-500 hover:bg-orange-600 text-white text-lg px-8 py-6 rounded-lg font-semibold transition-all transform hover:scale-105"
            >
              Commander Maintenant
            </Button>
            
            <Button
              onClick={handleMenu}
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6 rounded-lg font-semibold"
            >
              Voir le Menu
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-6 mt-16 pt-8 border-t border-white/20">
            <div>
              <p className="text-3xl font-bold text-orange-500">100+</p>
              <p className="text-gray-300">Clients Satisfaits</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-orange-500">5★</p>
              <p className="text-gray-300">Note Moyenne</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-orange-500">15 min</p>
              <p className="text-gray-300">Livraison Rapide</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -z-10"></div>
    </section>
  );
}
