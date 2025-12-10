import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CLIENT_WORK_CATEGORIES } from "@/lib/constants";
import { motion } from "framer-motion";
import { Film, Tv, Video } from "lucide-react";

const categoryIcons = {
  adFilms: Film,
  filmsAndShortFilms: Video,
  ottAndYoutube: Tv,
};

export default function ClientWork() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24">
        
        <section className="py-16 bg-muted/30 mb-16">
          <div className="container mx-auto px-6 text-center">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-primary font-medium tracking-widest text-sm uppercase mb-3 block"
            >
              Work I've Done
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-serif font-bold text-foreground"
            >
              Client Work
            </motion.h1>
          </div>
        </section>

        <section className="container mx-auto px-6 mb-24">
          <div className="space-y-20">
            {Object.entries(CLIENT_WORK_CATEGORIES).map(([key, category], categoryIndex) => {
              const IconComponent = categoryIcons[key as keyof typeof categoryIcons];
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                >
                  <div className="flex items-center gap-4 mb-8">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-3xl font-serif font-bold text-foreground">
                      {category.title}
                    </h2>
                  </div>
                  
                  <div className="flex flex-wrap gap-3">
                    {category.clients.map((client, index) => (
                      <motion.div
                        key={client}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.02 }}
                        className="bg-white border border-border/50 rounded-lg px-5 py-3 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300"
                        data-testid={`client-${client.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        <span className="text-foreground font-medium">{client}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
