import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useState, useCallback } from "react";
import { toast } from "sonner";
import { ShoppingCart, MapPin, Phone, User, AlertCircle } from "lucide-react";
import { validateOrderForm } from "@/lib/sanitization";

interface OrderFormData {
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  orderDetails: string;
}

interface FormErrors {
  [key: string]: string;
}

/**
 * Formulaire de Commande Sécurisé
 * Inclut validation complète, nettoyage des données et protection contre les attaques
 */
export default function OrderFormSecure() {
  const [formData, setFormData] = useState<OrderFormData>({
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    orderDetails: ""
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitAttempts, setSubmitAttempts] = useState(0);

  // Limite les tentatives de soumission (protection contre les attaques par force brute)
  const MAX_SUBMIT_ATTEMPTS = 10;
  const ATTEMPT_RESET_TIME = 60000; // 1 minute

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      
      // Limite la longueur de l'input pour prévenir les attaques
      const maxLength = name === 'orderDetails' ? 1000 : 255;
      const limitedValue = value.slice(0, maxLength);

      setFormData(prev => ({
        ...prev,
        [name]: limitedValue
      }));

      // Efface les erreurs pour ce champ quand l'utilisateur corrige
      if (errors[name]) {
        setErrors(prev => {
          const newErrors = { ...prev };
          delete newErrors[name];
          return newErrors;
        });
      }
    },
    [errors]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Vérifie les tentatives de soumission (protection contre les attaques par force brute)
    if (submitAttempts >= MAX_SUBMIT_ATTEMPTS) {
      toast.error("Trop de tentatives. Veuillez réessayer dans une minute.");
      return;
    }

    setSubmitAttempts(prev => prev + 1);

    // Réinitialise le compteur après 1 minute
    if (submitAttempts === 0) {
      setTimeout(() => setSubmitAttempts(0), ATTEMPT_RESET_TIME);
    }

    // Valide et nettoie les données
    const validation = validateOrderForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      toast.error("Veuillez corriger les erreurs du formulaire");
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      // Simule une vérification serveur (dans une vraie application, ce serait un appel API)
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Utilise les données validées et nettoyées
      const validatedData = validation.data!;
      const message = `Bonjour! Je voudrais passer une commande.\n\nNom: ${validatedData.firstName} ${validatedData.lastName}\nTéléphone: ${validatedData.phone}\nAdresse: ${validatedData.address}\nDétails: ${validatedData.orderDetails || "Voir le menu"}\n\nMerci!`;

      // Encode correctement l'URL pour prévenir les injections
      const whatsappUrl = `https://wa.me/221774694599?text=${encodeURIComponent(message)}`;

      // Valide l'URL avant de l'ouvrir
      try {
        new URL(whatsappUrl);
      } catch {
        toast.error("Erreur lors de la génération du lien WhatsApp");
        return;
      }

      toast.success("Commande confirmée! Redirection vers WhatsApp...");
      
      setTimeout(() => {
        // Ouvre dans un nouvel onglet avec des restrictions de sécurité
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      }, 1000);

      // Réinitialise le formulaire
      setFormData({
        firstName: "",
        lastName: "",
        phone: "",
        address: "",
        orderDetails: ""
      });

      // Réinitialise le compteur de tentatives
      setSubmitAttempts(0);
    } catch (error) {
      console.error('Erreur lors de la soumission:', error);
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
          {/* Affiche les erreurs globales */}
          {Object.keys(errors).length > 0 && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
              <AlertCircle className="text-red-500 flex-shrink-0" size={20} />
              <div>
                <h4 className="font-semibold text-red-900 mb-2">Erreurs du formulaire:</h4>
                <ul className="text-sm text-red-800 space-y-1">
                  {Object.entries(errors).map(([field, error]) => (
                    <li key={field}>• {error}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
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
                  maxLength={50}
                  className={`w-full px-4 py-3 rounded-lg border focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 text-black placeholder-gray-400 ${
                    errors.firstName ? 'border-red-500' : 'border-gray-200'
                  }`}
                  style={{ color: '#000000' }}
                  required
                  aria-invalid={!!errors.firstName}
                  aria-describedby={errors.firstName ? "firstName-error" : undefined}
                />
                {errors.firstName && (
                  <p id="firstName-error" className="text-sm text-red-500 mt-1">
                    {errors.firstName}
                  </p>
                )}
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
                  maxLength={50}
                  className={`w-full px-4 py-3 rounded-lg border focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 text-black placeholder-gray-400 ${
                    errors.lastName ? 'border-red-500' : 'border-gray-200'
                  }`}
                  style={{ color: '#000000' }}
                  required
                  aria-invalid={!!errors.lastName}
                  aria-describedby={errors.lastName ? "lastName-error" : undefined}
                />
                {errors.lastName && (
                  <p id="lastName-error" className="text-sm text-red-500 mt-1">
                    {errors.lastName}
                  </p>
                )}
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
                maxLength={20}
                className={`w-full px-4 py-3 rounded-lg border focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 text-black placeholder-gray-400 ${
                  errors.phone ? 'border-red-500' : 'border-gray-200'
                }`}
                style={{ color: '#000000' }}
                required
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-error" : undefined}
              />
              {errors.phone && (
                <p id="phone-error" className="text-sm text-red-500 mt-1">
                  {errors.phone}
                </p>
              )}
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
                maxLength={500}
                rows={3}
                className={`w-full px-4 py-3 rounded-lg border focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 resize-none text-black placeholder-gray-400 ${
                  errors.address ? 'border-red-500' : 'border-gray-200'
                }`}
                style={{ color: '#000000' }}
                required
                aria-invalid={!!errors.address}
                aria-describedby={errors.address ? "address-error" : undefined}
              />
              {errors.address && (
                <p id="address-error" className="text-sm text-red-500 mt-1">
                  {errors.address}
                </p>
              )}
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
                maxLength={1000}
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 resize-none text-black placeholder-gray-400"
                style={{ color: '#000000' }}
              />
              <p className="text-xs text-gray-500 mt-1">
                Décrivez vos plats préférés ou consultez notre menu ({formData.orderDetails.length}/1000)
              </p>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isSubmitting || submitAttempts >= MAX_SUBMIT_ATTEMPTS}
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
