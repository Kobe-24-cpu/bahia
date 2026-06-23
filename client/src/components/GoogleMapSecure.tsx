import { MapPin } from "lucide-react";

/**
 * Composant GoogleMap Sécurisé
 * Utilise une iframe React au lieu de innerHTML pour prévenir les injections XSS
 */
export default function GoogleMapSecure() {
  // Coordonnées de Bahia Fast Food (constantes, pas d'injection possible)
  const latitude = 14.7408639;
  const longitude = -17.4296651;
  const restaurantName = "Bahia Fast Food";
  const address = "Hann Mariste 2, Dakar";

  // URL Google Maps embed (constante, pas d'injection possible)
  const mapsEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3925.2345678901234!2d${longitude}!3d${latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s${encodeURIComponent(restaurantName)}!2s${encodeURIComponent(address)}!5e0!3m2!1sfr!2ssn!4v1234567890`;

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <MapPin className="text-orange-500" size={40} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Trouvez <span className="text-orange-500">Notre Localisation</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Hann Mariste 2, Lot n°84 - En face de la Brioche Dorée, Dakar
          </p>
        </div>

        {/* Map Container - Utilise une iframe React au lieu de innerHTML */}
        <div className="w-full h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-lg border border-border">
          <iframe
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen={true}
            referrerPolicy="no-referrer-when-downgrade"
            src={mapsEmbedUrl}
            title="Localisation Bahia Fast Food"
          />
        </div>

        {/* Info Box */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-background p-6 rounded-lg border border-border text-center">
            <h3 className="font-bold text-foreground mb-2">Adresse</h3>
            <p className="text-muted-foreground">
              Hann Mariste 2, Lot n°84
              <br />
              Dakar, Sénégal
            </p>
          </div>
          <div className="bg-background p-6 rounded-lg border border-border text-center">
            <h3 className="font-bold text-foreground mb-2">Téléphone</h3>
            <p className="text-muted-foreground">
              <a 
                href="tel:+221774694599" 
                className="text-orange-500 hover:underline"
                rel="noopener noreferrer"
              >
                +221 77 469 45 99
              </a>
              <br />
              <a 
                href="tel:+221338328846" 
                className="text-orange-500 hover:underline"
                rel="noopener noreferrer"
              >
                +221 33 832 88 46
              </a>
            </p>
          </div>
          <div className="bg-background p-6 rounded-lg border border-border text-center">
            <h3 className="font-bold text-foreground mb-2">Horaires</h3>
            <p className="text-muted-foreground">
              Lun: 10h-1h
              <br />
              Mar-Sam: 9h-1h
              <br />
              Dim: Fermé
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
