import { motion } from "framer-motion";
import { VIDEO_TESTIMONIALS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

interface TestimonialsProps {
  limit?: number;
  showViewMore?: boolean;
}

export function Testimonials({ limit, showViewMore = false }: TestimonialsProps) {
  const testimonials = limit ? VIDEO_TESTIMONIALS.slice(0, limit) : VIDEO_TESTIMONIALS;

  return (
    <section id="testimonials" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-3 block">Testimonials</span>
          <h2 className="text-4xl font-serif font-bold text-foreground mb-6">Client Love Stories</h2>
          <p className="text-muted-foreground">
            Hearing from my beautiful clients is the greatest reward. Here are a few words from people I've had the pleasure to work with.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-border/50 overflow-hidden"
              data-testid={`card-testimonial-${testimonial.id}`}
            >
              <div className="relative aspect-video w-full">
                {testimonial.streamableId.startsWith("PLACEHOLDER") ? (
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <span className="text-muted-foreground text-sm">Video {testimonial.id} - Coming Soon</span>
                  </div>
                ) : (
                  <iframe
                    src={`https://streamable.com/e/${testimonial.streamableId}?autoplay=0`}
                    frameBorder="0"
                    width="100%"
                    height="100%"
                    allowFullScreen
                    allow="autoplay"
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                    title={`Client Testimonial ${testimonial.id}`}
                    data-testid={`video-testimonial-${testimonial.id}`}
                  />
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {showViewMore && (
          <div className="text-center mt-12">
            <Link href="/testimonials">
              <Button variant="outline" size="lg" data-testid="button-view-more-testimonials">
                View All Testimonials
              </Button>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
