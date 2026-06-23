import Header from "@/components/Header";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import FAQ from "@/components/FAQ";
import Cart from "@/components/Cart";
import Footer from "@/components/Footer";

export default function ReviewsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              Avis & <span className="text-orange-500">FAQ</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Découvrez ce que nos clients pensent de nous et trouvez les réponses à vos questions
            </p>
          </div>
        </div>
        <TestimonialsCarousel />
        <FAQ />
      </main>
      <Cart />
      <Footer />
    </div>
  );
}
