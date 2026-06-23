import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import Newsletter from "@/components/Newsletter";
import GoogleMap from "@/components/GoogleMap";
import Cart from "@/components/Cart";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Gallery />
        <GoogleMap />
        <Newsletter />
      </main>
      <Cart />
      <Footer />
    </div>
  );
}
