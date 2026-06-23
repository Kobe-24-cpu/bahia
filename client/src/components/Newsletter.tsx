import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "sonner";
import { Mail } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !email.includes("@")) {
      toast.error("Veuillez entrer une adresse email valide");
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success("Merci! Vous recevrez nos offres spéciales par email");
      setEmail("");
    } catch (error) {
      toast.error("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Mail className="text-orange-500" size={40} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Recevez Nos <span className="text-orange-500">Offres Spéciales</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Inscrivez-vous à notre newsletter pour recevoir les dernières promotions et nouvelles spécialités
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <Input
              type="email"
              placeholder="Votre adresse email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg bg-background text-foreground border border-border focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
              required
            />
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 disabled:opacity-50"
            >
              {isSubmitting ? "Inscription..." : "S'inscrire"}
            </Button>
          </form>

          <p className="text-xs text-muted-foreground mt-4">
            Nous respectons votre vie privée. Désinscription possible à tout moment.
          </p>
        </div>
      </div>
    </section>
  );
}
