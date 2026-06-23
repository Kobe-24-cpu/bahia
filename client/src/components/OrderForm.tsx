import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";
import { ShoppingCart, MapPin, Phone, User } from "lucide-react";

interface OrderFormData {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  orderDetails: string;
}

export default function OrderForm() {
  const [formData, setFormData] = useState<OrderFormData>({
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    orderDetails: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.firstName || !formData.lastName || !formData.phone || !formData.address) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      return;
    }

    if (formData.phone.length < 9) {
      toast.error("Veuillez entrer un numéro de téléphone valide");
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const message = `Bonjour! Je voudrais passer une commande.\n\nNom: ${formData.firstName} ${formData.lastName}\nTéléphone: ${formData.phone}\nAdresse: ${formData.address}\nDétails: ${formData.orderDetails || "Voir le menu"}\n\nMerci!`;

      // Déterminer si c'est un mobile
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      
      // Format du numéro WhatsApp (sans + pour le schéma natif)
      const whatsappPhone = "221778575644";
      
      // URL WhatsApp adaptée au device
      let whatsappUrl: string;
      if (isMobile) {
        // Sur mobile, utiliser le schéma natif WhatsApp
        whatsappUrl = `whatsapp://send?phone=${whatsappPhone}&text=${encodeURIComponent(message)}`;
      } else {
        // Sur desktop, utiliser wa.me
        whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
      }

      toast.success("Commande confirmée! Redirection vers WhatsApp...");
      setTimeout(() => {
        // Essayer d'ouvrir avec le schéma natif d'abord
        if (isMobile) {
          window.location.href = whatsappUrl;
        } else {
          window.open(whatsappUrl, "_blank");
        }
      }, 1000);

      setFormData({
        firstName: "",
        lastName: "",
        phone: "",
        address: "",
        orderDetails: ""
      });
    } catch (error) {
      toast.error("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="order" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Formulaire de <span className="text-orange-500">Commande</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Remplissez ce formulaire pour passer votre commande. Nous vous contacterons rapidement pour confirmer.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-semibold text-gray-900 mb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <User size={18} className="text-orange-500" />
                    Prénom *
                  </div>
                </label>
                <Input
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="Votre prénom"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 text-black"
                  style={{ color: '#000000' }}
                  required
                />
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-semibold text-gray-900 mb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <User size={18} className="text-orange-500" />
                    Nom *
                  </div>
                </label>
                <Input
                  id="lastName"
                  name="lastName"
                  type="text"
                  placeholder="Votre nom"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 text-black"
                  style={{ color: '#000000' }}
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                <div className="flex items-center gap-2 mb-1">
                  <Phone size={18} className="text-orange-500" />
                  Téléphone *
                </div>
              </label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+221 77 000 00 00"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 text-black"
                style={{ color: '#000000' }}
                required
              />
              <p className="text-xs text-gray-500 mt-1">Format: +221 suivi de 9 chiffres</p>
            </div>

            {/* Address */}
            <div>
              <label htmlFor="address" className="block text-sm font-semibold text-gray-900 mb-2">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin size={18} className="text-orange-500" />
                  Adresse de Livraison *
                </div>
              </label>
              <Textarea
                id="address"
                name="address"
                placeholder="Ex: Rue X, Quartier Y, Dakar"
                value={formData.address}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 resize-none text-black"
                style={{ color: '#000000' }}
                required
              />
            </div>

            {/* Order Details */}
            <div>
              <label htmlFor="orderDetails" className="block text-sm font-semibold text-gray-900 mb-2">
                <div className="flex items-center gap-2 mb-1">
                  <ShoppingCart size={18} className="text-orange-500" />
                  Détails de la Commande
                </div>
              </label>
              <Textarea
                id="orderDetails"
                name="orderDetails"
                placeholder="Ex: 2 Tacos Beef, 1 Panini Chicken, 1 Frites..."
                value={formData.orderDetails}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 resize-none text-black"
                style={{ color: '#000000' }}
              />
              <p className="text-xs text-gray-500 mt-1">Décrivez vos plats préférés ou consultez notre menu</p>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 text-lg font-semibold rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <ShoppingCart size={20} />
              {isSubmitting ? "Traitement en cours..." : "Passer la Commande"}
            </Button>

            <p className="text-xs text-gray-500 text-center">
              Vous serez redirigé vers WhatsApp pour confirmer votre commande
            </p>
          </form>

          {/* Info Box */}
          <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded">
            <h4 className="font-bold text-blue-900 mb-2">Conseil</h4>
            <p className="text-blue-800 text-sm">
              Vous pouvez aussi nous appeler directement au +221 77 469 45 99 ou +221 33 832 88 46 pour passer votre commande rapidement.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
