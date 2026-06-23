import { Card } from "@/components/ui/card";
import { imageUrls } from "@/image-urls";
import { Check } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="relative">
            <img
              src={imageUrls.restaurantAmbiance.compressed}
              alt="Restaurant Bahia"
              className="w-full rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl"></div>
          </div>

          {/* Right: Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Pourquoi Choisir <span className="text-orange-500">Bahia</span>?
            </h2>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Depuis notre ouverture, Bahia Fast Food s'est imposé comme la destination incontournable pour les meilleurs tacos et paninis de Dakar. Nous combinons la tradition culinaire avec l'innovation moderne pour vous offrir une expérience gastronomique unique.
            </p>

            {/* Value Propositions */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Ingrédients Frais</h3>
                  <p className="text-gray-600">Nous utilisons uniquement des ingrédients de qualité premium, sélectionnés quotidiennement</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Préparation Artisanale</h3>
                  <p className="text-gray-600">Chaque plat est préparé avec soin par nos chefs expérimentés</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Livraison Rapide</h3>
                  <p className="text-gray-600">Commandez en ligne et recevez votre repas en moins de 15 minutes</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Prix Compétitifs</h3>
                  <p className="text-gray-600">Qualité premium sans vous ruiner - nos prix sont les meilleurs du marché</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-200">
              <div>
                <p className="text-3xl font-bold text-orange-500">500+</p>
                <p className="text-sm text-gray-600">Clients Heureux</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-orange-500">4.9★</p>
                <p className="text-sm text-gray-600">Note Moyenne</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-orange-500">2 ans</p>
                <p className="text-sm text-gray-600">D'Expérience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
