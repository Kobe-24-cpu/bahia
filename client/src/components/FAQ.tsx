import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    id: "1",
    question: "Quels sont vos horaires d'ouverture?",
    answer: "Nous sommes ouverts du lundi au samedi de 9h à 1h du matin, et le lundi de 10h à 1h. Nous sommes fermés le dimanche. Les horaires peuvent varier selon les jours fériés."
  },
  {
    id: "2",
    question: "Livrez-vous à domicile?",
    answer: "Oui! Nous livrons dans tout Dakar et ses environs. Les commandes sont généralement livrées en moins de 15 minutes. Vous pouvez passer commande par téléphone au +221 77 469 45 99 ou +221 33 832 88 46."
  },
  {
    id: "3",
    question: "Quel est le prix minimum pour une commande?",
    answer: "Il n'y a pas de prix minimum pour les commandes à emporter. Pour la livraison, nous acceptons les commandes à partir de 2 000 FCFA."
  },
  {
    id: "4",
    question: "Acceptez-vous les commandes en ligne?",
    answer: "Actuellement, nous acceptons les commandes par téléphone et WhatsApp. Vous pouvez nous contacter au +221 77 469 45 99 ou via WhatsApp pour passer votre commande rapidement."
  },
  {
    id: "5",
    question: "Avez-vous des options végétariennes?",
    answer: "Oui! Nous proposons des paninis et tacos végétariens avec légumes grillés, fromage et sauce pesto. N'hésitez pas à nous contacter pour des options personnalisées."
  },
  {
    id: "6",
    question: "Pouvez-vous accommoder les allergies alimentaires?",
    answer: "Absolument! Nous pouvons adapter nos plats selon vos besoins alimentaires. Veuillez nous informer de vos allergies lors de la commande pour que nous puissions préparer votre repas en toute sécurité."
  },
  {
    id: "7",
    question: "Proposez-vous des formules ou des offres spéciales?",
    answer: "Oui! Nous proposons régulièrement des offres spéciales et des formules combinées. Consultez notre menu ou appelez-nous pour connaître les offres du moment."
  }
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Questions <span className="text-orange-500">Fréquentes</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trouvez les réponses aux questions les plus posées par nos clients
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => toggleFAQ(item.id)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg font-semibold text-gray-900 text-left">
                  {item.question}
                </span>
                <ChevronDown
                  size={24}
                  className={`text-orange-500 flex-shrink-0 transition-transform duration-300 ${
                    openId === item.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openId === item.id && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                  <p className="text-gray-700 leading-relaxed">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">Vous n'avez pas trouvé votre réponse?</h3>
          <p className="text-lg mb-6 opacity-90">
            Contactez-nous directement, notre équipe est prête à vous aider!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+221774694599"
              className="inline-block bg-white text-orange-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Appeler: +221 77 469 45 99
            </a>
            <a
              href="https://wa.me/221774694599"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white/20 hover:bg-white/30 border-2 border-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
