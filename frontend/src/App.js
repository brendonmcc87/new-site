import { useState } from "react";
import "@/App.css";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PromoBanner from "@/components/PromoBanner";
import Services from "@/components/Services";
import FeaturedProducts from "@/components/FeaturedProducts";
import ReadyMadeApparel from "@/components/ReadyMadeApparel";
import LazorbackMerch from "@/components/LazorbackMerch";
import Gallery from "@/components/Gallery";
import QuoteModal from "@/components/QuoteModal";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";

function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  const handleQuoteClick = () => {
    setIsQuoteModalOpen(true);
  };

  return (
    <div className="App bg-black min-h-screen">
      <Header onQuoteClick={handleQuoteClick} />
      <Hero onQuoteClick={handleQuoteClick} />
      <PromoBanner onQuoteClick={handleQuoteClick} />
      <Services />
      <FeaturedProducts onQuoteClick={handleQuoteClick} />
      <ReadyMadeApparel />
      <LazorbackMerch />
      <Gallery />
      <Footer onQuoteClick={handleQuoteClick} />
      <QuoteModal 
        isOpen={isQuoteModalOpen} 
        onClose={() => setIsQuoteModalOpen(false)} 
      />
      <Toaster />
    </div>
  );
}

export default App;
