import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Portfolio as PortfolioSection } from "@/components/sections/Portfolio";
import { motion } from "framer-motion";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
         <section className="py-12 bg-muted/30 mb-8">
          <div className="container mx-auto px-6 text-center">
             <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-serif font-bold text-foreground"
            >
              Portfolio
            </motion.h1>
          </div>
        </section>
        <PortfolioSection />
      </main>
      <Footer />
    </div>
  );
}
