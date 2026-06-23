import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Client Satisfait",
    role: "Avis Google",
    content: "Rapide et efficace! J'ai adoré l'accueil, une jeune femme très polie et un manager dynamique. Nous avons besoin de ce type de service à la clientèle à Dakar. Grâce à toute l'équipe... continuez!",
    rating: 5,
    avatar: "👨‍💼"
  },
  {
    id: "2",
    name: "Client Régulier",
    role: "Avis Google",
    content: "J'y ai mangé plusieurs plats pendant mon séjour, tous très bons. Le personnel est également sympathique, contrairement à leurs voisins de l'autre côté de la rue. Je le recommande vivement!",
    rating: 5,
    avatar: "👨‍🍳"
  },
  {
    id: "3",
    name: "Aminata Diallo",
    role: "Cliente Régulière",
    content: "Les meilleurs tacos que j'ai jamais goûtés! La qualité est impeccable et le service est très rapide. Je recommande vivement Bahia Fast Food à tous mes amis!",
    rating: 5,
    avatar: "👩‍🦱"
  },
  {
    id: "4",
    name: "Moussa Sow",
    role: "Homme d'Affaires",
    content: "Parfait pour les déjeuners d'affaires. Les paninis sont délicieux et la livraison est toujours à l'heure. Merci Bahia pour ce service excellent!",
    rating: 5,
    avatar: "👨‍💼"
  },
  {
    id: "5",
    name: "Fatou Ba",
    role: "Étudiante",
    content: "Excellent rapport qualité-prix! Les portions sont généreuses et les saveurs sont incroyables. C'est devenu mon endroit préféré pour manger à Dakar!",
    rating: 5,
    avatar: "👩‍🎓"
  },
  {
    id: "6",
    name: "Ibrahima Ndiaye",
    role: "Développeur",
    content: "J'ai commandé plusieurs fois et je n'ai jamais été déçu. Les tacos sont frais, savoureux et livrés rapidement. Bravo à toute l'équipe de Bahia!",
    rating: 5,
    avatar: "👨‍💻"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Ce Que Disent Nos <span className="text-orange-500">Clients</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Des centaines de clients satisfaits nous font confiance chaque jour
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="p-6 hover:shadow-lg transition-all duration-300 border-0 hover:-translate-y-1"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-orange-500 text-orange-500"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-6 leading-relaxed text-sm">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{testimonial.name}</p>
                  <p className="text-xs text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Social Proof */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-orange-500 mb-2">4.0★</p>
              <p className="text-gray-600">Note Moyenne sur Google (38 avis)</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-orange-500 mb-2">98%</p>
              <p className="text-gray-600">Taux de Satisfaction Client</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-orange-500 mb-2">500+</p>
              <p className="text-gray-600">Clients Satisfaits</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
