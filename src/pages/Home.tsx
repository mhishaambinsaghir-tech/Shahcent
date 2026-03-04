import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Star, ArrowRight, Shield, Zap, Package, Droplets } from 'lucide-react';
import { Product } from '../types';

export const Home = ({ onNavigate, onSelectProduct }: { onNavigate: (page: string) => void, onSelectProduct: (product: Product) => void }) => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setFeaturedProducts(data.slice(0, 5)));
  }, []);

  // Parallax scroll effect
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[110vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0 ease-out duration-75"
          style={{ transform: `translateY(${scrollY * 0.4}px)` }}
        >
          <img
            src="/images/hero-bg.png"
            className="w-full h-full object-cover scale-110"
            alt="SHAHCENT Luxury Fragrance"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black/40 via-brand-black/80 to-brand-black"></div>
          {/* Animated Gradient Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(198,167,94,0.1),transparent_70%)] animate-pulse"></div>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none z-[5]">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-brand-gold/30 rounded-full"
              initial={{
                x: Math.random() * 100 + "%",
                y: Math.random() * 100 + "%",
                opacity: Math.random() * 0.5
              }}
              animate={{
                y: ["-10%", "110%"],
                opacity: [0, 0.5, 0]
              }}
              transition={{
                duration: 10 + Math.random() * 20,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 20
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-6 mt-[-10vh]">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, letterSpacing: "1em" }}
            animate={{ opacity: 1, scale: 1, letterSpacing: "0.4em" }}
            transition={{ duration: 2, ease: "easeOut" }}
          >
            <h1 className="text-7xl md:text-[10rem] font-serif font-bold gold-text-gradient mb-6 drop-shadow-[0_0_30px_rgba(198,167,94,0.2)]">
              SHAHCENT
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1.5 }}
          >
            <p className="text-lg md:text-xl uppercase tracking-[0.6em] text-brand-gold-light mb-4">
              Luxury in Every Drop
            </p>
            <p className="text-sm font-light italic text-brand-gray tracking-[0.2em] mb-12 max-w-lg mx-auto">
              “Crafted for Presence. Designed for Power.”
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="flex flex-col md:flex-row items-center justify-center gap-8"
          >
            <button
              onClick={() => onNavigate('products')}
              className="relative px-12 py-5 bg-brand-gold text-brand-black font-bold uppercase tracking-[0.3em] overflow-hidden group transition-all duration-500 hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">Shop Collection</span>
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
              {/* Button Pulse Glow */}
              <div className="absolute inset-0 rounded-none shadow-[0_0_30px_rgba(198,167,94,0.5)] animate-pulse"></div>
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="px-12 py-5 border border-brand-gold/50 text-brand-gold font-bold uppercase tracking-[0.3em] hover:bg-brand-gold/10 transition-all duration-300 backdrop-blur-sm"
            >
              Our Legacy
            </button>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 15, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-16 left-1/2 -translate-x-1/2 text-brand-gold"
        >
          <div className="w-px h-24 bg-gradient-to-b from-brand-gold via-brand-gold/20 to-transparent mx-auto"></div>
        </motion.div>
      </section>

      {/* Featured Products */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-6xl font-serif mb-4">The Collection</h2>
            <div className="w-24 h-1 bg-brand-gold"></div>
          </div>
          <button
            onClick={() => onNavigate('products')}
            className="flex items-center space-x-2 text-brand-gold uppercase tracking-widest text-sm font-bold group"
          >
            <span>View All Products</span>
            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {featuredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer relative"
              onClick={() => onSelectProduct(product)}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-white/5 mb-8 transition-all duration-500 group-hover:shadow-[0_0_40px_rgba(198,167,94,0.15)] rounded-sm">
                {/* Gold Border on Hover */}
                <div className="absolute inset-x-0 inset-y-0 border border-brand-gold/0 group-hover:border-brand-gold/30 transition-colors duration-700 z-20"></div>

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Glass Reflection Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[1.2s] ease-in-out z-10"></div>

                <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-brand-black/0 transition-colors duration-500"></div>

                {/* Fragrance Notes Preview on Hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-30 bg-brand-black/40 backdrop-blur-[2px]">
                  <div className="text-center p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-brand-gold mb-4">Fragrance Profile</p>
                    <div className="space-y-2">
                      <p className="text-xs text-white/90 italic">Top: {product.top_notes?.split(',')[0]}</p>
                      <p className="text-xs text-white/90 italic">Heart: {product.middle_notes?.split(',')[0]}</p>
                      <p className="text-xs text-white/90 italic">Base: {product.base_notes?.split(',')[0]}</p>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-brand-black via-brand-black/80 to-transparent z-40">
                  <button className="w-full py-4 bg-brand-gold text-brand-black font-bold uppercase tracking-[0.3em] text-[10px] hover:bg-white transition-colors duration-300">
                    Discover Scent
                  </button>
                </div>
              </div>
              <div className="text-center group-hover:translate-y-[-5px] transition-transform duration-500">
                <p className="text-[10px] uppercase tracking-[0.4em] text-brand-gold/60 mb-3">{product.category}</p>
                <h3 className="text-2xl font-serif mb-3 tracking-wide">{product.name}</h3>
                <div className="w-8 h-px bg-brand-gold/30 mx-auto mb-4 group-hover:w-16 transition-all duration-500"></div>
                <p className="text-xl font-light tracking-widest">${product.price.toFixed(2)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Signature Collection Spotlight */}
      {featuredProducts[0] && (
        <section className="py-40 bg-brand-black relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-24">
              <h2 className="text-sm uppercase tracking-[0.8em] text-brand-gold mb-6">The Masterpiece</h2>
              <h3 className="text-5xl md:text-7xl font-serif mb-8">The Signature Collection</h3>
              <div className="w-32 h-px bg-brand-gold mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative group cursor-pointer"
                onClick={() => onSelectProduct(featuredProducts[0])}
              >
                <div className="absolute -inset-4 border border-brand-gold/20 translate-x-4 translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700"></div>
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={featuredProducts[0].image}
                    alt={featuredProducts[0].name}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 bg-brand-gold/5 group-hover:bg-transparent transition-colors duration-700"></div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className="space-y-10"
              >
                <p className="text-brand-gold uppercase tracking-[0.4em] text-xs">Featured Fragment</p>
                <h4 className="text-4xl md:text-6xl font-serif leading-tight">{featuredProducts[0].name}</h4>
                <p className="text-lg text-brand-gray leading-relaxed font-light italic">
                  "A deep, commanding essence designed for those who leave a mark. This signature blend represents the absolute pinnacle of SHAHCENT’s olfactory craftsmanship."
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-px bg-brand-gold"></div>
                    <p className="text-sm uppercase tracking-widest text-white">Pure Concentrated Oils</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-px bg-brand-gold"></div>
                    <p className="text-sm uppercase tracking-widest text-white">48-Hour Presence</p>
                  </div>
                </div>
                <button
                  onClick={() => onSelectProduct(featuredProducts[0])}
                  className="px-12 py-5 border border-brand-gold text-brand-gold font-bold uppercase tracking-[0.3em] hover:bg-brand-gold hover:text-brand-black transition-all duration-500"
                >
                  Explore the Legend
                </button>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* The Philosophy Section */}
      <section className="py-40 relative overflow-hidden">
        <div className="absolute inset-0 radial-highlight opacity-50"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <h2 className="text-sm uppercase tracking-[0.6em] text-brand-gold">The Philosophy of SHAHCENT</h2>
            <div className="space-y-8">
              <p className="text-4xl md:text-6xl font-serif italic leading-snug text-white/90">
                “SHAHCENT is not just fragrance. <br className="hidden md:block" /> It is identity. It is authority.”
              </p>
              <p className="text-xl text-brand-gray leading-relaxed font-light tracking-wide max-w-2xl mx-auto">
                It is the silent introduction before you speak. We believe in the power of presence — crafted in exclusive, small batches for those who demand more than just a scent.
              </p>
            </div>
            <div className="pt-8 flex flex-col items-center space-y-4">
              <div className="w-px h-20 bg-gradient-to-b from-brand-gold to-transparent"></div>
              <p className="text-[10px] uppercase tracking-[0.4em] text-brand-gold">Crafted in Small Batches</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section - Refined */}
      <section className="py-40 bg-brand-gold-green/5 relative overflow-hidden border-y border-white/5">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-serif font-bold text-brand-gold whitespace-nowrap letter-spacing-royal">
            SHAHCENT
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-16 flex justify-center"
          >
            <div className="w-20 h-px bg-brand-gold self-center opacity-30"></div>
            <Droplets className="mx-10 text-brand-gold" size={40} strokeWidth={1} />
            <div className="w-20 h-px bg-brand-gold self-center opacity-30"></div>
          </motion.div>

          <h2 className="text-5xl md:text-7xl font-serif mb-12 leading-tight">Crafted for Presence. <br /> Designed for Power.</h2>
          <p className="text-xl text-brand-gray leading-relaxed mb-20 font-light max-w-3xl mx-auto">
            Our perfume beads are meticulously crafted using the finest high-concentration oils, ensuring a scent that doesn't just linger, but commands the atmosphere. Every grain is a testament to our commitment to absolute luxury.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { val: "48h+", label: "Presence" },
              { val: "100%", label: "Pure Oils" },
              { val: "Exclusive", label: "Batches" },
              { val: "Premium", label: "Oud" }
            ].map((stat, i) => (
              <div key={i} className="space-y-4">
                <p className="text-4xl font-serif text-brand-gold">{stat.val}</p>
                <div className="w-8 h-px bg-brand-gold/30 mx-auto"></div>
                <p className="text-[10px] uppercase tracking-[0.4em] text-brand-gray">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 glass-card rounded-full flex items-center justify-center mx-auto text-brand-gold">
              <Shield size={28} />
            </div>
            <h4 className="text-lg font-serif">Premium Quality</h4>
            <p className="text-sm text-brand-gray">Only the most exquisite and rare ingredients make it into our beads.</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 glass-card rounded-full flex items-center justify-center mx-auto text-brand-gold">
              <Zap size={28} />
            </div>
            <h4 className="text-lg font-serif">Long Lasting</h4>
            <p className="text-sm text-brand-gray">Our unique bead technology ensures a slow, consistent release of fragrance.</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 glass-card rounded-full flex items-center justify-center mx-auto text-brand-gold">
              <Droplets size={28} />
            </div>
            <h4 className="text-lg font-serif">Unique Blends</h4>
            <p className="text-sm text-brand-gray">Signature scents that you won't find anywhere else in the world.</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-16 h-16 glass-card rounded-full flex items-center justify-center mx-auto text-brand-gold">
              <Package size={28} />
            </div>
            <h4 className="text-lg font-serif">Luxury Packaging</h4>
            <p className="text-sm text-brand-gray">Every order is an unboxing experience worthy of royalty.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-brand-black border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-serif text-center mb-20">Voices of Royalty</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Alexander V.", text: "SHAHCENT has completely changed my fragrance game. The longevity is unlike anything I've ever experienced.", rating: 5 },
              { name: "Sofia R.", text: "The SHAHSAWAR blend is pure magic. It's sophisticated, bold, and always gets me compliments.", rating: 5 },
              { name: "Marcus T.", text: "Luxury in every sense of the word. From the packaging to the scent, it's absolute perfection.", rating: 5 }
            ].map((review, idx) => (
              <div key={idx} className="glass-card p-10 space-y-6">
                <div className="flex text-brand-gold">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="italic text-brand-gray leading-relaxed">"{review.text}"</p>
                <div>
                  <p className="font-bold tracking-widest text-sm">{review.name}</p>
                  <p className="text-[10px] text-brand-gold uppercase tracking-widest">Verified Collector</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
