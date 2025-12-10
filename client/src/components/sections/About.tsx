import { motion } from "framer-motion";
import { IMAGES } from "@/lib/constants";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 relative"
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto md:mr-auto">
              {/* Decorative Frame */}
              <div className="absolute top-4 -left-4 w-full h-full border-2 border-primary/30 rounded-lg -z-10" />
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-primary/10 rounded-lg -z-10" />
              
              <img
                src={IMAGES.portfolio[0].src} 
                alt="Vruti Soni Portrait"
                className="w-full h-full object-cover rounded-lg shadow-xl"
              />
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full md:w-1/2"
          >
            <span className="text-primary font-medium tracking-widest text-sm uppercase mb-4 block">About Me</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-8">
              Artistry Beyond <br/><span className="italic text-primary">Expectation</span>
            </h2>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
              <p>
                Hello, I'm Vruti. With over a decade of experience in the beauty industry, 
                I view every face as a unique canvas. My journey began in fine arts, which heavily 
                influences my approach to color theory and facial structure.
              </p>
              <p>
                I specialize in creating flawless, long-lasting looks that range from 
                ethereal bridal glows to avant-garde editorial statements. My philosophy is simple: 
                makeup should not mask your features, but rather illuminate the beauty that is already there.
              </p>
              <p>
                When I'm not on set or preparing a bride for her special day, you can find me 
                experimenting with new textures and keeping up with the latest global beauty trends 
                to bring the best to my clients.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
