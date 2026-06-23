import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import SocialLinks from "./SocialLinks";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  const navigateTo = (path: string) => {
    window.location.href = path;
    setIsMenuOpen(false);
  };

  const isActive = (path: string) => location === path;

  return (
    <header className="sticky top-0 z-50 bg-card shadow-lg border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo("/")}>
            <span className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent" style={{fontFamily: "'Playfair Display', serif"}}>Bahia</span>
          </div>

          {/* Social Links */}
          <div className="hidden md:flex">
            <SocialLinks className="flex items-center gap-4" iconSize={20} />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="/"
              className={`transition-colors font-medium ${
                isActive("/") ? "text-orange-500" : "text-foreground hover:text-orange-500"
              }`}
            >
              Accueil
            </a>
            <a
              href="/menu"
              className={`transition-colors font-medium ${
                isActive("/menu") ? "text-orange-500" : "text-foreground hover:text-orange-500"
              }`}
            >
              Menu
            </a>
            <a
              href="/avis"
              className={`transition-colors font-medium ${
                isActive("/avis") ? "text-orange-500" : "text-foreground hover:text-orange-500"
              }`}
            >
              Avis & FAQ
            </a>
            <Button
              onClick={() => navigateTo("/livraison")}
              className={`${
                isActive("/livraison")
                  ? "bg-orange-600"
                  : "bg-orange-500 hover:bg-orange-600"
              } text-white transition-all`}
            >
              Commander
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-foreground hover:text-orange-500 transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4 border-t border-border pt-4">
            <a
              href="/"
              className={`transition-colors font-medium ${
                isActive("/") ? "text-orange-500" : "text-foreground hover:text-orange-500"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Accueil
            </a>
            <a
              href="/menu"
              className={`transition-colors font-medium ${
                isActive("/menu") ? "text-orange-500" : "text-foreground hover:text-orange-500"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Menu
            </a>
            <a
              href="/avis"
              className={`transition-colors font-medium ${
                isActive("/avis") ? "text-orange-500" : "text-foreground hover:text-orange-500"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Avis & FAQ
            </a>
            <Button
              onClick={() => navigateTo("/livraison")}
              className="bg-orange-500 hover:bg-orange-600 text-white w-full"
            >
              Commander
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
