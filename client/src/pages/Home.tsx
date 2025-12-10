import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { Portfolio } from "@/components/sections/Portfolio";
import { Contact } from "@/components/sections/Contact";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Testimonials limit={3} showViewMore={true} />
        <Portfolio limit={6} showViewMore={true} />
        
        <section className="py-20 bg-foreground text-white text-center">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-serif mb-6">Commercial & Editorial Features</h2>
            <p className="text-gray-300 max-w-2xl mx-auto mb-8">
              Explore my collaborative work with top brands and publications.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a href="/client-work" className="inline-block border border-white px-8 py-3 rounded-full hover:bg-white hover:text-black transition-colors uppercase tracking-widest text-sm font-medium" data-testid="link-client-work">
                View Client Work
              </a>
            </motion.div>
          </div>
        </section>
        
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
