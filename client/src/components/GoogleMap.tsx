import { MapPin } from "lucide-react";

export default function GoogleMap() {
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

        {/* Map Container */}
        <div className="w-full h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-lg border border-border">
          <iframe
            width="100%"
            height="100%"
            frameBorder="0"
            style={{ border: 0 }}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3856.4!2d-17.4296651!3d14.7408639!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDQ0JzI3LjEiTiAxN8KwMjUnNDYuOCJX!5e0!3m2!1sfr!2ssn!4v1680000000000!5m2!1sfr!2ssn"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Bahia Fast Food - Localisation"
          ></iframe>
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
              <a href="tel:+221774694599" className="text-orange-500 hover:underline">
                +221 77 469 45 99
              </a>
              <br />
              <a href="tel:+221338328846" className="text-orange-500 hover:underline">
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
