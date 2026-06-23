import { Heart } from "lucide-react";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent" style={{fontFamily: "'Playfair Display', serif"}}>Bahia</span>
            </div>
            <p className="text-sm text-gray-400">
              Les meilleurs tacos et paninis de Dakar, préparés avec passion et des ingrédients frais.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#menu" className="hover:text-orange-500 transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-orange-500 transition-colors">
                  À Propos
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-orange-500 transition-colors">
                  Avis Clients
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-orange-500 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:+221774694599" className="hover:text-orange-500 transition-colors">
                  +221 77 469 45 99
                </a>
              </li>
              <li>
                <a href="tel:+221338328846" className="hover:text-orange-500 transition-colors">
                  +221 33 832 88 46
                </a>
              </li>
              <li className="text-gray-400" style={{color: '#c0c0c0'}}>Hann Mariste 2, Lot n°84</li>
              <li className="text-gray-400">En face de la Brioche Dorée</li>
              <li className="text-gray-400">Dakar, Sénégal</li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-bold text-white mb-4">Horaires</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">Lun: 10h - 1h</li>
              <li className="text-gray-400">Mar-Sam: 9h - 1h</li>
              <li className="text-orange-500 font-semibold">Dim: Fermé</li>
              <li className="text-gray-400 mt-4">Livraison rapide</li>
              <li className="text-gray-400">dans votre quartier</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-400">
              © {currentYear} Bahia Fast Food. Tous droits réservés.
            </p>
            <SocialLinks className="flex items-center gap-4" iconSize={18} />
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Fait avec</span>
              <Heart size={16} className="text-orange-500 fill-orange-500" />
              <span>à Dakar</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
