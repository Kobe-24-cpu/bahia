import Header from "@/components/Header";
import Menu from "@/components/Menu";
import Cart from "@/components/Cart";
import Footer from "@/components/Footer";

export default function MenuPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              Notre <span className="text-orange-500">Menu</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Découvrez tous nos délicieux plats préparés avec passion et des ingrédients frais
            </p>
          </div>
        </div>
        <Menu />
      </main>
      <Cart />
      <Footer />
    </div>
  );
}
