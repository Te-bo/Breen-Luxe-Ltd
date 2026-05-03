/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  Instagram, 
  Send, 
  Menu, 
  X, 
  ArrowRight, 
  Star, 
  ShieldCheck, 
  Truck,
  Globe
} from 'lucide-react';
import { 
  BRAND_NAME, 
  BRAND_TAGLINE, 
  NAVIGATION, 
  COLLECTIONS, 
} from './constants';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="border-b border-border-subtle h-20 flex justify-between items-center px-10 uppercase text-[11px] tracking-[0.2em] font-sans sticky top-0 bg-luxury-black/90 backdrop-blur-md z-50">
      <div className="flex items-center gap-10">
        <div className="font-bold text-base tracking-widest">
          {BRAND_NAME.split(' ')[0]} <span className="text-gold">{BRAND_NAME.split(' ')[1]}</span>
        </div>
        <div className="hidden lg:flex gap-10 opacity-70">
          {NAVIGATION.map((item) => (
            <a key={item.name} href={item.href} className="hover:text-gold transition-colors">{item.name}</a>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-10">
        <a href="#contact" className="text-gold hidden md:block hover:opacity-80">Private Inquiries</a>
        <button className="lg:hidden" onClick={() => setIsMenuOpen(true)}>
          <Menu className="w-5 h-5" />
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-luxury-black z-[60] flex flex-col items-center justify-center gap-8"
          >
            <button className="absolute top-8 right-8" onClick={() => setIsMenuOpen(false)}>
              <X className="w-8 h-8 text-gold" />
            </button>
            {NAVIGATION.map((item) => (
              <a 
                key={item.name} 
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-serif italic tracking-widest text-luxury-gray hover:text-gold transition-colors"
              >
                {item.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="grid md:grid-cols-12 border-b border-border-subtle min-h-[90vh]">
      <div className="md:col-span-1 border-r border-border-subtle hidden md:flex flex-col justify-around items-center py-10 opacity-40">
        <span className="vertical-text uppercase text-[10px] tracking-[0.2em]">Global Presence</span>
        <div className="w-[1px] h-32 bg-gold/30" />
        <span className="vertical-text uppercase text-[10px] tracking-[0.2em]">Bespoke Service</span>
      </div>

      <div className="md:col-span-6 flex flex-col justify-center px-10 py-20 md:py-0 border-r border-border-subtle">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-gold text-[11px] tracking-[0.3em] font-sans mb-8 border-l border-gold pl-6"
        >
          UNPARALLELED EXCLUSIVITY
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl lg:text-8xl mb-8 leading-[1.1]"
        >
          Define Your <br />
          <span className="md:pl-16 font-serif italic text-gold">Legacy.</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base font-sans text-luxury-gray/60 max-w-md leading-relaxed mb-12"
        >
          {BRAND_TAGLINE}
        </motion.p>
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a href="#collections" className="btn-luxury inline-block">Start Consultation</a>
        </motion.div>
      </div>

      <div className="md:col-span-5 luxury-gradient relative flex items-center justify-center p-12 overflow-hidden">
        <div className="absolute top-10 left-10 text-[120px] font-serif italic text-gold opacity-5 pointer-events-none">BL</div>
        <div className="relative z-10 w-full max-w-sm aspect-[4/5] bg-luxury-black/50 border border-white/5 p-6 flex flex-col justify-between group">
          <div className="absolute inset-4 border border-gold/10 group-hover:border-gold/30 transition-colors pointer-events-none" />
          <div className="h-full w-full grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 overflow-hidden">
             <img 
              src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=2000&auto=format&fit=crop" 
              alt="Breen Luxe Hero"
              className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="mt-6">
            <div className="text-gold text-[10px] tracking-widest mb-1">FEATURED ASSET</div>
            <div className="text-lg tracking-wide italic">The Executive Monarch</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const StatsBar = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 border-b border-border-subtle divide-y md:divide-y-0 md:divide-x divide-border-subtle">
       {[
        { label: "Assets Handcrafted", value: "1,200+" },
        { label: "Master Artisans", value: "15" },
        { label: "Bespoke Fittings", value: "450+" },
        { label: "Global Reach", value: "24/7" }
      ].map((stat) => (
        <div key={stat.label} className="p-8 flex flex-col gap-2">
          <span className="text-3xl font-serif italic text-gold font-light">{stat.value}</span>
          <span className="text-[9px] uppercase tracking-[0.2em] opacity-40">{stat.label}</span>
        </div>
      ))}
    </div>
  );
};

const CollectionSection = () => {
  return (
    <section id="collections" className="bg-luxury-black overflow-hidden">
      <div className="border-b border-border-subtle p-10 md:p-20 flex flex-col md:flex-row justify-between items-end gap-10">
        <div className="max-w-2xl">
          <span className="text-gold text-[10px] tracking-[0.4em] uppercase mb-4 block">Selected Works</span>
          <h2 className="text-5xl md:text-7xl mb-6">Curated <span className="text-gold">Editions.</span></h2>
          <p className="opacity-50 font-sans text-sm max-w-sm leading-relaxed tracking-wide">Hand-selected masterpieces from our latest archives, designed for the modern elite.</p>
        </div>
        <a href="#bespoke" className="text-gold uppercase text-[10px] tracking-widest border-b border-gold pb-2 hover:opacity-50 transition-opacity">View The Vault</a>
      </div>

      {COLLECTIONS.map((collection, idx) => (
        <div key={collection.id} className={`grid grid-cols-1 md:grid-cols-3 border-b border-border-subtle transition-colors hover:bg-white/[0.02]`}>
          <div className="p-10 border-r border-border-subtle">
            <span className="text-[10px] opacity-40 mb-4 block tracking-tighter">0{idx + 1}</span>
            <h3 className="text-3xl mb-4 italic">{collection.title}</h3>
            <p className="text-xs opacity-50 leading-relaxed font-sans">{collection.description}</p>
          </div>
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-3">
            {collection.items.slice(0, 3).map((item, i) => (
              <div key={item.id} className={`p-10 border-r border-border-subtle flex flex-col gap-6 group cursor-pointer ${i === 2 ? 'md:border-r-0' : ''}`}>
                <div className="aspect-square bg-white/5 overflow-hidden border border-white/5 relative">
                  <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm tracking-wide group-hover:text-gold transition-colors">{item.name}</span>
                    <span className="text-[11px] font-sans opacity-50">{item.price}</span>
                  </div>
                  <div className="flex gap-1 h-[1px] bg-border-subtle relative overflow-hidden">
                    <motion.div 
                      whileHover={{ left: '100%' }}
                      className="absolute inset-0 bg-gold transition-all duration-500 -left-full" 
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

const BespokeStory = () => {
  return (
    <section id="bespoke" className="grid grid-cols-1 md:grid-cols-2 border-b border-border-subtle min-h-[60vh] bg-luxury-black">
      <div className="p-10 md:p-20 border-r border-border-subtle flex flex-col justify-center">
        <span className="text-gold text-[10px] tracking-[0.4em] uppercase mb-8 block font-sans">The Private Dialogue</span>
        <h2 className="text-5xl md:text-7xl mb-10 leading-[1.1]">Elite <br /><span className="text-gold italic font-normal">Bespoke.</span></h2>
        <p className="opacity-50 text-sm font-sans mb-12 leading-relaxed max-w-sm tracking-wide">
          Our bespoke line uses imported exotic skins and personalized fitting sessions to create a one-of-one silhouette that mirrors your ambition.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
           <div className="flex flex-col gap-2">
             <Star className="w-5 h-5 text-gold" />
             <span className="text-xs uppercase tracking-widest italic">Exotic Materiality</span>
           </div>
           <div className="flex flex-col gap-2">
             <ShieldCheck className="w-5 h-5 text-gold" />
             <span className="text-xs uppercase tracking-widest italic">Anatomical Precision</span>
           </div>
        </div>
        <a href="#contact" className="btn-luxury self-start">Request Consultation</a>
      </div>
      <div className="luxury-gradient p-10 md:p-20 relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay">
          <img 
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop" 
            alt="Artisanship" 
            className="w-full h-full object-cover grayscale"
          />
        </div>
        <div className="relative z-10 text-center">
           <p className="text-4xl md:text-6xl italic font-serif mb-6 leading-tight">"A legacy you <br />can walk in."</p>
           <span className="text-[10px] uppercase font-sans tracking-[0.3em] opacity-40">— Breen Luxe Craft Masters</span>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="grid grid-cols-1 lg:grid-cols-12 border-b border-border-subtle bg-luxury-black">
      <div className="lg:col-span-5 border-r border-border-subtle p-10 md:p-20 bg-black/40">
        <span className="text-gold text-[10px] tracking-[0.6em] uppercase mb-10 block">Connoisseur Access</span>
        <h2 className="text-5xl md:text-7xl mb-12 leading-tight italic font-light">Initiate <br /><span className="text-gold">Archives.</span></h2>
        
        <div className="space-y-10">
          <div className="flex flex-col gap-2">
            <span className="text-[9px] uppercase tracking-[0.2em] opacity-40">Direct Pulse</span>
            <span className="text-sm font-sans tracking-widest hover:text-gold transition-colors cursor-pointer italic underline">@BreenLuxe (Instagram)</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-[9px] uppercase tracking-[0.2em] opacity-40">Private Line</span>
            <span className="text-sm font-sans tracking-widest italic underline">+234 Office Lagos</span>
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 p-10 md:p-20 flex items-center justify-center">
        <form className="w-full max-w-xl grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="flex flex-col gap-2 border-b border-white/10 pb-4">
            <label className="text-[10px] uppercase tracking-widest opacity-40">Client Name</label>
            <input type="text" className="bg-transparent focus:outline-none text-sm placeholder:opacity-20" placeholder="IDENTITY..." />
          </div>
          <div className="flex flex-col gap-2 border-b border-white/10 pb-4">
            <label className="text-[10px] uppercase tracking-widest opacity-40">Digital Address</label>
            <input type="email" className="bg-transparent focus:outline-none text-sm placeholder:opacity-20" placeholder="MAIL@" />
          </div>
          <div className="md:col-span-2 flex flex-col gap-2 border-b border-white/10 pb-4">
            <label className="text-[10px] uppercase tracking-widest opacity-40">Service Category</label>
            <select className="bg-transparent focus:outline-none text-sm appearance-none cursor-pointer">
              <option value="bespoke" className="bg-luxury-black">BESPOKE VAULT</option>
              <option value="formal" className="bg-luxury-black">FORMAL ARCHIVE</option>
              <option value="native" className="bg-luxury-black">NATIVE HERITAGE</option>
              <option value="press" className="bg-luxury-black">PRESS / INQUIRY</option>
            </select>
          </div>
          <div className="md:col-span-2 flex flex-col gap-2 border-b border-white/10 pb-4">
            <label className="text-[10px] uppercase tracking-widest opacity-40">The Inquiry</label>
            <textarea rows={1} className="bg-transparent focus:outline-none text-sm placeholder:opacity-20 resize-none h-auto overflow-hidden" placeholder="DESCRIBE YOUR VISION..." />
          </div>
          <div className="md:col-span-2 pt-6">
            <button className="btn-luxury w-full">Transmit Inquiry</button>
          </div>
        </form>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-luxury-black border-t border-border-subtle">
       <div className="grid grid-cols-1 md:grid-cols-12 border-b border-border-subtle overflow-hidden">
          <div className="md:col-span-4 p-10 md:p-16 border-r border-border-subtle flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-serif italic mb-6">Breen <span className="text-gold">Luxe.</span></h2>
              <p className="opacity-40 text-xs leading-relaxed max-w-xs font-sans tracking-wide">
                Nigeria's premier lifestyle authority. Bridging indigenous craftsmanship with world-class luxury standards.
              </p>
            </div>
            <div className="flex gap-4 mt-20">
              <Instagram className="w-5 h-5 opacity-40 hover:opacity-100 cursor-pointer" />
              <Send className="w-5 h-5 opacity-40 hover:opacity-100 cursor-pointer" />
            </div>
          </div>
          
          <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-4 divide-x divide-border-subtle">
            {[
              { title: "ARCHIVES", links: ["THE FORMAL LINE", "NATIVE HERITAGE", "BESPOKE VAULT", "CURATED GIFTS"] },
              { title: "ASSISTANCE", links: ["PRIVATE FITTINGS", "SIZING GUIDE", "WORLDWIDE CARE", "LEGAL NOTICE"] },
              { title: "DISCOVERY", links: ["OUR STORY", "THE WORKSHOP", "ARTISANSHIP", "PRESS"] },
              { title: "DIGITAL", links: ["NEWSLETTER", "CLIENT PORTAL", "CAREERS", "INSTAGRAM"] }
            ].map((col) => (
              <div key={col.title} className="p-10 flex flex-col gap-6">
                <span className="text-[11px] text-gold tracking-widest mb-4 italic font-serif">{col.title}</span>
                <ul className="flex flex-col gap-4">
                  {col.links.map(link => (
                    <li key={link} className="text-[11px] opacity-40 hover:opacity-100 cursor-pointer tracking-[0.1em]">{link}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
       </div>
       <div className="p-8 flex flex-col md:flex-row justify-between items-center bg-black/20 text-[9px] uppercase tracking-[0.3em] opacity-30 gap-6">
         <span>© {new Date().getFullYear()} BREEN LUXE LTD. LAGOS, NIGERIA.</span>
         <div className="flex gap-10">
           <span>PRIVACY</span>
           <span>TERMS</span>
           <span>ACCESSIBILITY</span>
         </div>
       </div>
    </footer>
  );
};

const StorySection = () => {
  return (
    <section id="story" className="grid grid-cols-1 lg:grid-cols-2 border-b border-border-subtle bg-luxury-black">
      <div className="order-2 lg:order-1 relative border-r border-border-subtle">
        <div className="aspect-[3/4] overflow-hidden grayscale opacity-50">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop" 
            alt="Lagos workshop"
            className="w-full h-full object-cover"
          />
        </div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="absolute -bottom-10 -right-10 bg-gold text-luxury-black p-8 md:p-12 hidden md:block max-w-sm"
        >
          <h4 className="text-xl italic mb-4">Born in Lagos, <br />Designed for the World.</h4>
          <p className="text-luxury-black/60 text-[9px] font-sans uppercase tracking-widest leading-relaxed">
            Every Breen Luxe creation carries the pulse of our city and the precision of global standards.
          </p>
        </motion.div>
      </div>

      <div className="order-1 lg:order-2 p-10 md:p-20 flex flex-col justify-center">
        <span className="text-gold text-[10px] uppercase tracking-[0.6em] font-sans mb-8 block">Our Heritage</span>
        <h2 className="text-5xl md:text-7xl mb-10 leading-tight italic">Bridging <span className="text-gold font-normal not-italic">History</span> <br />& Horizon</h2>
        <p className="opacity-50 font-sans text-sm mb-10 leading-relaxed max-w-md tracking-wide">
          Breen Luxe Ltd began with a simple mission: to disrupt the Nigerian market by bridging the gap between accessible quality and ultra-luxury exclusivity.
        </p>
        <div className="space-y-6 text-xs opacity-60 font-sans leading-relaxed tracking-wide">
          <p>
            While our entry point is footwear, our vision is a holistic lifestyle brand that defines the style and identity of the modern African.
          </p>
          <p className="italic border-l border-gold pl-6 py-2">
            "We curate experiences, not just products."
          </p>
        </div>

        <div className="grid grid-cols-2 gap-12 mt-16 border-t border-white/5 pt-12">
          <div>
            <span className="block text-4xl font-serif italic text-gold mb-2">10+</span>
            <span className="text-[9px] uppercase tracking-widest opacity-40 font-sans">Master Artisans</span>
          </div>
          <div>
            <span className="block text-4xl font-serif italic text-gold mb-2">100%</span>
            <span className="text-[9px] uppercase tracking-widest opacity-40 font-sans">Indigenous Sourcing</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="selection:bg-gold selection:text-luxury-black font-sans leading-tight">
      <Navbar />
      <div className="max-w-[1920px] mx-auto border-x border-border-subtle min-h-screen">
        <Hero />
        <StatsBar />
        <CollectionSection />
        
        {/* Quote Break */}
        <section className="bg-luxury-black border-b border-border-subtle p-10 md:p-32 flex flex-col items-center text-center">
            <span className="text-gold text-[10px] tracking-[0.6em] uppercase mb-16 block font-sans">Echoes of Excellence</span>
            <blockquote className="text-4xl md:text-7xl font-serif italic mb-16 max-w-5xl leading-[1.1] font-light">
              "Breen Luxe isn't just footwear; it's a statement of professionalism and cultural pride."
            </blockquote>
            <div className="flex flex-col items-center">
              <div className="w-16 h-1 bg-gold mb-6" />
              <span className="text-xs uppercase tracking-[0.3em] font-sans mb-1">Adewale O.</span>
              <span className="text-[9px] uppercase tracking-widest font-sans opacity-40">Tech Executive — Lagos Archipelagos</span>
            </div>
        </section>

        <BespokeStory />
        <StorySection />
        <ContactSection />
        <Footer />
      </div>
    </div>
  );
}
