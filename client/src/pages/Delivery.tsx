import Header from "@/components/Header";
import OrderForm from "@/components/OrderForm";
import GoogleMap from "@/components/GoogleMap";
import Cart from "@/components/Cart";
import Footer from "@/components/Footer";
import DeliveryEstimate from "@/components/DeliveryEstimate";

export default function DeliveryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              Passer une <span className="text-orange-500">Commande</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Remplissez le formulaire ci-dessous pour commander vos plats préférés. Livraison rapide à Dakar!
            </p>
          </div>
        </div>
        <DeliveryEstimate />
        <OrderForm />
        <GoogleMap />
      </main>
      <Cart />
      <Footer />
    </div>
  );
}
