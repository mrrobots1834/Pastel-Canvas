import heroImage from "@assets/hero-image_1765391375669.jpg";
import artistic1 from "@assets/stock_images/artistic_makeup_fash_4cdc7aa2.jpg";
import artistic2 from "@assets/stock_images/artistic_makeup_fash_6627250b.jpg";
import artistic3 from "@assets/stock_images/artistic_makeup_fash_56e1aa3d.jpg";
import artistic4 from "@assets/stock_images/artistic_makeup_fash_71336fac.jpg";
import bridal1 from "@assets/stock_images/bridal_makeup_soft_g_fdc96692.jpg";
import bridal2 from "@assets/stock_images/bridal_makeup_soft_g_104cb920.jpg";
import bridal3 from "@assets/stock_images/bridal_makeup_soft_g_9ec40f8e.jpg";
import commercial1 from "@assets/stock_images/fashion_magazine_adv_1daec768.jpg";
import commercial2 from "@assets/stock_images/fashion_magazine_adv_4c5407c2.jpg";
import commercial3 from "@assets/stock_images/fashion_magazine_adv_c11029f7.jpg";

export const IMAGES = {
  hero: heroImage,
  portfolio: [
    { src: artistic1, category: "Editorial", title: "Avant Garde Vision", description: "Vogue Italia Submission" },
    { src: bridal1, category: "Bridal", title: "Summer Wedding", description: "Natural glow for a beach ceremony" },
    { src: artistic2, category: "Editorial", title: "Neon Dreams", description: "Cyberpunk inspired editorial shoot" },
    { src: bridal2, category: "Bridal", title: "Classic Elegance", description: "Traditional church wedding look" },
    { src: artistic3, category: "Creative", title: "Texture & Color", description: "Exploration of texture in makeup" },
    { src: bridal3, category: "Bridal", title: "Boho Chic", description: "Outdoor rustic wedding style" },
    { src: artistic4, category: "Editorial", title: "High Contrast", description: "Bold liner and shadows" },
  ],
  clientWork: [
    { src: commercial1, client: "Vogue", title: "Spring Collection", role: "Lead Makeup Artist" },
    { src: commercial2, client: "Sephora", title: "Holiday Campaign", role: "Assistant Artist" },
    { src: commercial3, client: "Elle Magazine", title: "Cover Shoot", role: "Key Makeup Artist" },
  ]
};

export const VIDEO_TESTIMONIALS = [
  { id: 1, streamableId: "62n0bo" },
  { id: 2, streamableId: "lu0fu4" },
  { id: 3, streamableId: "dceybm" },
  { id: 4, streamableId: "PLACEHOLDER_4" },
  { id: 5, streamableId: "PLACEHOLDER_5" },
  { id: 6, streamableId: "PLACEHOLDER_6" },
  { id: 7, streamableId: "PLACEHOLDER_7" },
  { id: 8, streamableId: "PLACEHOLDER_8" },
  { id: 9, streamableId: "PLACEHOLDER_9" },
];

export const CLIENT_WORK_CATEGORIES = {
  adFilms: {
    title: "Ad Films",
    clients: [
      "Renault Triber", "Malabar", "Shemaroo TV", "Sugar Cosmetic", "Bank of Baroda",
      "Philips", "Sunpure Oil", "Kayamchurn", "JSW Steel", "Ganesh Daliya",
      "Parle", "Flipkart", "Borosil", "Zivame", "Shyaway", "Skybags",
      "Boat Watch", "Too Yum", "Larah", "Welme", "Bajaj Allianz", "SBI Life",
      "Kotak", "Mars Cosmetic", "Robin White", "PNG", "CaratLane", "Hawkins",
      "Caprese", "Dosti", "Kora", "Fae Beauty", "Purrfeto", "Kumon",
      "Finolex", "Axion", "Bombay Shaving Company", "Sleek Kitchen Appliances",
      "Senco Gold and Diamond Jewelry"
    ]
  },
  filmsAndShortFilms: {
    title: "Films & Short Films",
    clients: [
      "Gandhi Ni Golmal", "Mr Kabadi", "Ameena", "Atman",
      "Indu in a Burkha", "Bhagubai", "The Waiting"
    ]
  },
  ottAndYoutube: {
    title: "OTT & YouTube",
    clients: [
      "Bhagodi Binii Bhatnakar", "Roshans", "Off Beat", "FilterCopy",
      "India's Best Resorts", "Blink", "Pocket Films"
    ]
  }
};

export const CONTACT_INFO = {
  phone: "+91 98765 43210",
  email: "vruti@vrutisoni.com"
};

export const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Client Work", href: "/client-work" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Contact", href: "/contact" },
];
