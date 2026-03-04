import React from 'react';
import { motion } from 'motion/react';
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../CartContext';

export const Cart = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const { cart, updateQuantity, removeFromCart, totalPrice, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="pt-48 pb-32 px-6 text-center max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-24 h-24 bg-brand-gold/5 rounded-full flex items-center justify-center mx-auto mb-10 text-brand-gold/50"
        >
          <ShoppingBag size={40} strokeWidth={1} />
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-serif mb-6 tracking-wide">Your Collection is Awaiting</h1>
        <p className="text-brand-gray mb-12 max-w-md mx-auto font-light leading-relaxed">
          It seems you haven't added any of our royal fragrances to your collection yet. Begin your olfactory journey today.
        </p>
        <button
          onClick={() => onNavigate('products')}
          className="px-12 py-5 bg-brand-gold text-brand-black font-bold uppercase tracking-[0.3em] hover:bg-white transition-all duration-500 hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(198,167,94,0.2)]"
        >
          Explore Collection
        </button>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-4">
        <h1 className="text-5xl md:text-6xl font-serif tracking-tight">Your Cart</h1>
        <p className="text-[10px] uppercase tracking-[0.5em] text-brand-gold">Trusted by 1,000+ Discerning Collectors</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-8">
          {cart.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col sm:flex-row items-center gap-8 p-6 glass-card"
            >
              <div className="w-32 h-32 shrink-0 bg-white/5 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex-1 text-center sm:text-left">
                <p className="text-[10px] uppercase tracking-widest text-brand-gold mb-1">{item.category}</p>
                <h3 className="text-xl font-serif mb-2">{item.name}</h3>
                <p className="text-brand-gray text-xs mb-4 line-clamp-1">{item.description}</p>
                <p className="text-lg font-bold">${item.price.toFixed(2)}</p>
              </div>

              <div className="flex items-center border border-white/20 h-10">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="px-3 hover:text-brand-gold transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="px-3 hover:text-brand-gold transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>

              <div className="text-right hidden sm:block">
                <p className="text-lg font-bold text-brand-gold">${(item.price * item.quantity).toFixed(2)}</p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-brand-gray hover:text-red-500 transition-colors mt-2"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="sm:hidden text-red-500 text-xs uppercase tracking-widest font-bold"
              >
                Remove Item
              </button>
            </motion.div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="glass-card p-8 sticky top-32">
            <h2 className="text-2xl font-serif mb-8 border-b border-white/10 pb-4">Order Summary</h2>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-brand-gray">
                <span>Subtotal ({totalItems} items)</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-brand-gray">
                <span>Shipping</span>
                <span className="text-brand-gold uppercase text-[10px] font-bold tracking-widest">Complimentary</span>
              </div>
              <div className="flex justify-between text-brand-gray">
                <span>Tax</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="pt-6 border-t border-white/10 flex justify-between items-baseline">
                <span className="text-sm uppercase tracking-widest text-brand-gray">Total Amount</span>
                <span className="text-3xl font-serif text-brand-gold">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => onNavigate('checkout')}
              className="w-full py-5 bg-brand-gold text-brand-black font-bold uppercase tracking-[0.3em] hover:bg-white transition-all duration-500 flex items-center justify-center space-x-4 shadow-[0_0_40px_rgba(198,167,94,0.1)] group"
            >
              <span>Begin Checkout</span>
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-500" />
            </button>

            <div className="mt-8 space-y-4">
              <p className="text-[9px] text-brand-gray text-center uppercase tracking-[0.4em] leading-relaxed">
                Secure checkout powered by SHAHCENT. <br /> Complimentary shipping on all royal orders.
              </p>
              <div className="flex justify-center space-x-6 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
                <div className="text-[10px] font-bold border border-white px-2 py-1">VISA</div>
                <div className="text-[10px] font-bold border border-white px-2 py-1">MC</div>
                <div className="text-[10px] font-bold border border-white px-2 py-1">AMEX</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
