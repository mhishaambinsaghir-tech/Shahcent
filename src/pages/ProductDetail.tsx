import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, ArrowLeft, Minus, Plus, Star, Droplets } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../CartContext';

export const ProductDetail = ({ product, onBack, onNavigate, onSelectProduct }: { product: Product, onBack: () => void, onNavigate: (page: string) => void, onSelectProduct: (product: Product) => void }) => {
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setRelatedProducts(data.filter((p: Product) => p.id !== product.id).slice(0, 3)));
    window.scrollTo(0, 0);
  }, [product]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    // Optional: Show success toast or navigate to cart
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-brand-gray hover:text-brand-gold transition-colors mb-12 uppercase tracking-widest text-xs font-bold"
      >
        <ArrowLeft size={16} />
        <span>Back to Collection</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
        {/* Image Section */}
        <div className="relative group overflow-hidden bg-white/5 aspect-square">
          <motion.img
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-125 cursor-zoom-in"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-6 left-6 bg-brand-gold text-brand-black px-4 py-1 text-[10px] font-bold uppercase tracking-widest">
            {product.category}
          </div>
        </div>

        {/* Info Section */}
        <div className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-6xl font-serif mb-4">{product.name}</h1>
            <div className="flex items-center space-x-4 mb-8">
              <div className="flex text-brand-gold">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <span className="text-brand-gray text-xs uppercase tracking-widest">48 Reviews</span>
            </div>

            <p className="text-3xl font-medium mb-8 text-brand-gold">${product.price.toFixed(2)}</p>

            <p className="text-brand-gray leading-relaxed mb-12 text-lg">
              {product.description}
            </p>

            {/* Fragrance Pyramid Visualization */}
            <div className="mb-16">
              <h3 className="text-[10px] uppercase tracking-[0.5em] text-brand-gold mb-10 text-center lg:text-left">The Olfactory Journey</h3>
              <div className="relative pl-8 space-y-12">
                <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-brand-gold via-brand-gold/20 to-transparent"></div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="relative"
                >
                  <div className="absolute -left-[33.5px] top-1 w-2 h-2 rounded-full bg-brand-gold shadow-[0_0_10px_rgba(198,167,94,0.8)]"></div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-brand-gold mb-2">Top Notes • The Introduction</p>
                  <p className="text-sm font-light text-white/90 leading-relaxed italic">{product.top_notes || "Radiant citrus and morning dew."}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="relative"
                >
                  <div className="absolute -left-[33.5px] top-1 w-2 h-2 rounded-full bg-brand-gold/40"></div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-brand-gold mb-2">Heart Notes • The Soul</p>
                  <p className="text-sm font-light text-white/90 leading-relaxed italic">{product.middle_notes || "Velvety rose and midnight jasmine."}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="relative"
                >
                  <div className="absolute -left-[33.5px] top-1 w-2 h-2 rounded-full bg-brand-gold/10"></div>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-brand-gold mb-2">Base Notes • The Legacy</p>
                  <p className="text-sm font-light text-white/90 leading-relaxed italic">{product.base_notes || "Deep oud and commanding santal."}</p>
                </motion.div>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-3 gap-6 mb-12 border-y border-white/5 py-10">
              <div className="text-center">
                <p className="text-[9px] uppercase tracking-[0.3em] text-brand-gray mb-2">Sillage</p>
                <p className="text-sm font-serif text-brand-gold">Strong</p>
              </div>
              <div className="text-center border-x border-white/5">
                <p className="text-[9px] uppercase tracking-[0.3em] text-brand-gray mb-2">Longevity</p>
                <p className="text-sm font-serif text-brand-gold">12+ Hours</p>
              </div>
              <div className="text-center">
                <p className="text-[9px] uppercase tracking-[0.3em] text-brand-gray mb-2">Best For</p>
                <p className="text-[10px] uppercase tracking-widest text-brand-gold">Evening / Royal</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="flex items-center border border-white/20 h-14">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 hover:text-brand-gold transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 hover:text-brand-gold transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 w-full sm:w-auto bg-brand-gold text-brand-black h-14 font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 flex items-center justify-center space-x-3"
              >
                <ShoppingBag size={20} />
                <span>Add to Cart</span>
              </button>
            </div>

            <button
              onClick={() => { handleAddToCart(); onNavigate('cart'); }}
              className="w-full mt-4 border border-white/20 h-14 font-bold uppercase tracking-widest hover:bg-white hover:text-brand-black transition-all duration-300"
            >
              Buy It Now
            </button>
          </motion.div>
        </div>
      </div>

      {/* Related Products */}
      <section className="pt-20 border-t border-white/10">
        <h2 className="text-3xl font-serif mb-12 text-center">You May Also Like</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {relatedProducts.map((p) => (
            <div
              key={p.id}
              className="group cursor-pointer text-center"
              onClick={() => { window.scrollTo(0, 0); onSelectProduct(p); }}
            >
              <div className="relative aspect-square overflow-hidden bg-white/5 mb-6">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-xl font-serif mb-2">{p.name}</h3>
              <p className="text-brand-gold font-medium">${p.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
