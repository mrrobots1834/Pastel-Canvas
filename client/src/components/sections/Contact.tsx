import { motion } from "framer-motion";
import { CONTACT_INFO } from "@/lib/constants";
import { Phone, Mail } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-primary font-medium tracking-widest text-sm uppercase mb-3 block">Get in Touch</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Let's Create Beauty Together</h2>
          <p className="text-muted-foreground text-lg mb-12">
            Whether it's for your wedding day, a photoshoot, or a special event, I'd love to hear from you.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-8">
            <motion.a
              href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-4 bg-muted/30 rounded-2xl px-8 py-6 hover:bg-muted/50 transition-colors group"
              data-testid="link-phone"
            >
              <div className="bg-primary/10 p-4 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <Phone className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-foreground text-lg">Phone</h4>
                <p className="text-muted-foreground">{CONTACT_INFO.phone}</p>
              </div>
            </motion.a>

            <motion.a
              href={`mailto:${CONTACT_INFO.email}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-4 bg-muted/30 rounded-2xl px-8 py-6 hover:bg-muted/50 transition-colors group"
              data-testid="link-email"
            >
              <div className="bg-primary/10 p-4 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <Mail className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-foreground text-lg">Email</h4>
                <p className="text-muted-foreground">{CONTACT_INFO.email}</p>
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
