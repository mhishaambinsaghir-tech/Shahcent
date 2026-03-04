import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, Instagram, Facebook, Twitter, Phone } from 'lucide-react';
import { useCart } from '../CartContext';

export const Navbar = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'bg-brand-black/95 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-10'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-brand-gold">
          <Menu size={24} />
        </button>

        <div className="hidden md:flex space-x-12 text-[11px] uppercase tracking-[0.3em] font-medium">
          <button onClick={() => onNavigate('home')} className="relative group overflow-hidden py-1">
            <span className="hover:text-brand-gold transition-colors duration-300">Home</span>
            <span className="absolute bottom-0 left-0 w-full h-px bg-brand-gold -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></span>
          </button>
          <button onClick={() => onNavigate('products')} className="relative group overflow-hidden py-1">
            <span className="hover:text-brand-gold transition-colors duration-300">Collection</span>
            <span className="absolute bottom-0 left-0 w-full h-px bg-brand-gold -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></span>
          </button>
          <button onClick={() => onNavigate('about')} className="relative group overflow-hidden py-1">
            <span className="hover:text-brand-gold transition-colors duration-300">Legacy</span>
            <span className="absolute bottom-0 left-0 w-full h-px bg-brand-gold -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></span>
          </button>
        </div>

        <button
          onClick={() => onNavigate('home')}
          className="text-3xl font-serif tracking-[0.4em] font-bold absolute left-1/2 -translate-x-1/2"
        >
          <span className="gold-text-gradient">SHAHCENT</span>
        </button>

        <div className="flex items-center space-x-8">
          <button onClick={() => onNavigate('cart')} className="relative group p-2">
            <ShoppingBag size={22} className="group-hover:text-brand-gold transition-colors duration-300" />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 bg-brand-gold text-brand-black text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(198,167,94,0.5)]">
                {totalItems}
              </span>
            )}
          </button>
          <div className="hidden md:block h-4 w-px bg-white/10"></div>
          <button className="hidden md:block text-[11px] uppercase tracking-[0.2em] hover:text-brand-gold transition-colors duration-300 p-2">Account</button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-0 bg-brand-black z-[60] flex flex-col"
          >
            <div className="p-8 flex justify-between items-center border-b border-white/5">
              <span className="text-xl font-serif gold-text-gradient font-bold tracking-widest">SHAHCENT</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-brand-gold p-2">
                <X size={28} />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-center px-12 space-y-10">
              {[
                { name: 'Home', id: 'home' },
                { name: 'Collection', id: 'products' },
                { name: 'Our Legacy', id: 'about' },
                { name: `Cart (${totalItems})`, id: 'cart' }
              ].map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  onClick={() => { onNavigate(item.id); setIsMobileMenuOpen(false); }}
                  className="text-left text-4xl font-serif hover:text-brand-gold transition-colors focus:text-brand-gold outline-none"
                >
                  {item.name}
                </motion.button>
              ))}
            </div>

            <div className="p-12 border-t border-white/5 bg-white/[0.02]">
              <p className="text-[10px] uppercase tracking-[0.4em] text-brand-gold mb-8">Follow the Legacy</p>
              <div className="flex space-x-8">
                <Instagram size={20} className="text-brand-gray hover:text-brand-gold transition-colors" />
                <Facebook size={20} className="text-brand-gray hover:text-brand-gold transition-colors" />
                <Twitter size={20} className="text-brand-gray hover:text-brand-gold transition-colors" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-brand-black border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <h3 className="text-2xl font-serif gold-text-gradient font-bold tracking-widest">SHAHCENT</h3>
          <p className="text-brand-gray text-sm leading-relaxed">
            Luxury in every drop. We redefine the essence of power and royalty through our exclusive perfume beads.
          </p>
          <div className="flex space-x-4">
            <Instagram size={20} className="text-brand-gray hover:text-brand-gold cursor-pointer" />
            <Facebook size={20} className="text-brand-gray hover:text-brand-gold cursor-pointer" />
            <Twitter size={20} className="text-brand-gray hover:text-brand-gold cursor-pointer" />
          </div>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest font-bold mb-6 text-brand-gold">Collection</h4>
          <ul className="space-y-4 text-sm text-brand-gray">
            <li className="hover:text-white cursor-pointer">Signature Series</li>
            <li className="hover:text-white cursor-pointer">Premium Oud</li>
            <li className="hover:text-white cursor-pointer">Minimalist Blends</li>
            <li className="hover:text-white cursor-pointer">Limited Editions</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest font-bold mb-6 text-brand-gold">Company</h4>
          <ul className="space-y-4 text-sm text-brand-gray">
            <li className="hover:text-white cursor-pointer">Our Story</li>
            <li className="hover:text-white cursor-pointer">Sustainability</li>
            <li className="hover:text-white cursor-pointer">Contact Us</li>
            <li className="hover:text-white cursor-pointer">Shipping & Returns</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm uppercase tracking-widest font-bold mb-6 text-brand-gold">Newsletter</h4>
          <p className="text-brand-gray text-sm mb-4">Join the inner circle for exclusive releases.</p>
          <div className="flex">
            <input
              type="email"
              placeholder="Email Address"
              className="bg-white/5 border border-white/10 px-4 py-2 text-sm w-full focus:outline-none focus:border-brand-gold"
            />
            <button className="bg-brand-gold text-brand-black px-4 py-2 text-sm font-bold uppercase tracking-widest">Join</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-brand-gray">
        <p>© 2024 SHAHCENT LUXURY FRAGRANCE. ALL RIGHTS RESERVED.</p>
        <div className="flex space-x-8 mt-4 md:mt-0">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>

      <a
        href="https://wa.me/yournumber"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-40"
      >
        <Phone size={24} />
      </a>
    </footer>
  );
};
