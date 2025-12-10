import { Facebook, Instagram, Twitter, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted/30 pt-16 pb-8 px-6 border-t border-border/40">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-serif font-bold text-foreground mb-2">VRUTI SONI</h3>
          <p className="text-muted-foreground text-sm max-w-xs">
            Professional makeup artist specializing in editorial, bridal, and commercial beauty.
          </p>
        </div>

        <div className="flex gap-6">
          <a href="#" className="p-2 bg-white rounded-full shadow-sm hover:shadow-md hover:text-primary transition-all">
            <Instagram size={20} />
          </a>
          <a href="#" className="p-2 bg-white rounded-full shadow-sm hover:shadow-md hover:text-primary transition-all">
            <Facebook size={20} />
          </a>
          <a href="#" className="p-2 bg-white rounded-full shadow-sm hover:shadow-md hover:text-primary transition-all">
            <Twitter size={20} />
          </a>
          <a href="mailto:hello@vrutisoni.com" className="p-2 bg-white rounded-full shadow-sm hover:shadow-md hover:text-primary transition-all">
            <Mail size={20} />
          </a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-border/40 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} Vruti Soni Makeup Artistry. All rights reserved.
      </div>
    </footer>
  );
}
