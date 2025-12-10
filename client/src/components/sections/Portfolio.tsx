import { motion } from "framer-motion";
import { IMAGES } from "@/lib/constants";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

interface PortfolioProps {
  limit?: number;
  showViewMore?: boolean;
}

export function Portfolio({ limit, showViewMore = false }: PortfolioProps) {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Bridal", "Editorial", "Creative"];

  const allFilteredImages = activeFilter === "All" 
    ? IMAGES.portfolio 
    : IMAGES.portfolio.filter(img => img.category === activeFilter);

  const filteredImages = limit ? allFilteredImages.slice(0, limit) : allFilteredImages;

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <span className="text-primary font-medium tracking-widest text-sm uppercase mb-3 block">Portfolio</span>
            <h2 className="text-4xl font-serif font-bold text-foreground">Selected Works</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm transition-all duration-300 border",
                  activeFilter === filter
                    ? "bg-primary text-white border-primary shadow-md"
                    : "bg-transparent text-muted-foreground border-transparent hover:border-border hover:bg-muted/30"
                )}
                data-testid={`button-filter-${filter.toLowerCase()}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredImages.map((image, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              key={`${image.title}-${index}`}
              className="group relative overflow-hidden rounded-xl cursor-pointer"
              data-testid={`card-portfolio-${index}`}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-primary text-xs font-medium uppercase tracking-widest mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  {image.category}
                </span>
                <h3 className="text-white font-serif text-xl mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                  {image.title}
                </h3>
                <p className="text-white/80 text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-150">
                  {image.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {showViewMore && (
          <div className="text-center mt-12">
            <Link href="/portfolio">
              <Button variant="outline" size="lg" data-testid="button-view-more-portfolio">
                View All Works
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
