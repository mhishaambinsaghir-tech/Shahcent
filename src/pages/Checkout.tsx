import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CreditCard, Truck, CheckCircle, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useCart } from '../CartContext';
import { OrderData } from '../types';

export const Checkout = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const { cart, totalPrice, clearCart } = useCart();
  const [isOrdered, setIsOrdered] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'cod' as 'card' | 'cod'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const orderData: OrderData = {
      customer_name: formData.fullName,
      phone: formData.phone,
      address: formData.address,
      city: formData.city,
      postal_code: formData.postalCode,
      payment_method: formData.paymentMethod,
      total: totalPrice,
      items: cart
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      if (res.ok) {
        setIsOrdered(true);
        clearCart();
      }
    } catch (error) {
      console.error("Order failed", error);
    }
  };

  if (isOrdered) {
    return (
      <div className="pt-40 pb-20 px-6 text-center max-w-7xl mx-auto">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-brand-gold/20 rounded-full flex items-center justify-center mx-auto mb-8 text-brand-gold"
        >
          <CheckCircle size={48} />
        </motion.div>
        <h1 className="text-5xl font-serif mb-4">Order Confirmed</h1>
        <p className="text-brand-gray mb-12 max-w-md mx-auto">
          Thank you for choosing SHAHCENT. Your royal fragrance is being prepared for shipment. You will receive a confirmation message shortly.
        </p>
        <button
          onClick={() => onNavigate('home')}
          className="px-10 py-4 bg-brand-gold text-brand-black font-bold uppercase tracking-widest hover:bg-white transition-all duration-300"
        >
          Return to Home
        </button>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
        <button
          onClick={() => onNavigate('cart')}
          className="flex items-center space-x-2 text-brand-gray hover:text-brand-gold transition-colors uppercase tracking-widest text-[10px] font-bold group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Cart</span>
        </button>

        {/* Progress Bar */}
        <div className="flex items-center space-x-4">
          <div className="flex flex-col items-center">
            <div className="w-6 h-6 rounded-full border border-brand-gold bg-brand-gold flex items-center justify-center text-[10px] text-brand-black font-bold mb-2">1</div>
            <span className="text-[9px] uppercase tracking-widest text-brand-gold">Shipping</span>
          </div>
          <div className="w-16 h-px bg-brand-gold mb-6"></div>
          <div className="flex flex-col items-center opacity-40">
            <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-[10px] font-bold mb-2">2</div>
            <span className="text-[9px] uppercase tracking-widest">Payment</span>
          </div>
          <div className="w-16 h-px bg-white/10 mb-6"></div>
          <div className="flex flex-col items-center opacity-20">
            <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-[10px] font-bold mb-2">3</div>
            <span className="text-[9px] uppercase tracking-widest">Success</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Form */}
        <div>
          <h1 className="text-4xl font-serif mb-12">Checkout</h1>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-sm uppercase tracking-widest font-bold text-brand-gold">Shipping Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-brand-gray">Full Name</label>
                  <input
                    required
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-brand-gray">Phone Number</label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-brand-gray">Address</label>
                <input
                  required
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-brand-gray">City</label>
                  <input
                    required
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-brand-gray">Postal Code</label>
                  <input
                    required
                    type="text"
                    value={formData.postalCode}
                    onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-6 pt-8 border-t border-white/10">
              <h2 className="text-sm uppercase tracking-widest font-bold text-brand-gold">Payment Method</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                  className={`flex flex-col items-start p-6 border transition-all duration-500 relative overflow-hidden group ${formData.paymentMethod === 'cod' ? 'border-brand-gold bg-brand-gold/5 shadow-[0_0_20px_rgba(198,167,94,0.1)]' : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.05]'}`}
                >
                  <div className={`p-3 rounded-full mb-4 transition-colors ${formData.paymentMethod === 'cod' ? 'bg-brand-gold text-brand-black' : 'bg-white/5 text-brand-gray'}`}>
                    <Truck size={20} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] mb-2">Cash on Delivery</span>
                  <p className="text-[9px] text-brand-gray uppercase tracking-widest leading-relaxed">Pay with cash upon arrival</p>

                  {formData.paymentMethod === 'cod' && (
                    <motion.div layoutId="select-indicator" className="absolute top-4 right-4 w-2 h-2 bg-brand-gold rounded-full"></motion.div>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                  className={`flex flex-col items-start p-6 border transition-all duration-500 relative overflow-hidden group ${formData.paymentMethod === 'card' ? 'border-brand-gold bg-brand-gold/5 shadow-[0_0_20px_rgba(198,167,94,0.1)]' : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.05]'}`}
                >
                  <div className={`p-3 rounded-full mb-4 transition-colors ${formData.paymentMethod === 'card' ? 'bg-brand-gold text-brand-black' : 'bg-white/5 text-brand-gray'}`}>
                    <CreditCard size={20} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] mb-2">Credit / Debit Card</span>
                  <p className="text-[9px] text-brand-gray uppercase tracking-widest leading-relaxed">All major cards supported</p>

                  {formData.paymentMethod === 'card' && (
                    <motion.div layoutId="select-indicator" className="absolute top-4 right-4 w-2 h-2 bg-brand-gold rounded-full"></motion.div>
                  )}
                </button>
              </div>

              <AnimatePresence>
                {formData.paymentMethod === 'card' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="space-y-4 overflow-hidden"
                  >
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-brand-gray">Card Number</label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="0000 0000 0000 0000"
                          className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold"
                        />
                        <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-gray" size={18} />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-brand-gray">Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-brand-gray">CVV</label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-brand-gold"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-6">
              <button
                type="submit"
                className="w-full py-5 bg-brand-gold text-brand-black font-bold uppercase tracking-[0.3em] hover:bg-white transition-all duration-500 flex items-center justify-center space-x-3 shadow-[0_0_40px_rgba(198,167,94,0.1)] group"
              >
                <ShieldCheck size={20} className="group-hover:scale-110 transition-transform" />
                <span>{formData.paymentMethod === 'cod' ? 'Complete Order' : 'Secure Payment'}</span>
              </button>
              <div className="flex flex-col items-center space-y-4 pt-4">
                <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-brand-gray">
                  <ShieldCheck size={12} className="text-brand-gold" />
                  <span>All transactions are encrypted and secure</span>
                </div>
                <div className="text-[9px] text-brand-gray text-center uppercase tracking-widest opacity-40">
                  SHAHCENT Luxury Concierge • Royal Guarantee
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:pl-16">
          <div className="glass-card p-8 sticky top-32">
            <h2 className="text-2xl font-serif mb-8 border-b border-white/10 pb-4">Your Order</h2>
            <div className="space-y-6 mb-8 max-h-96 overflow-y-auto pr-2">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-white/5 shrink-0 overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold uppercase tracking-widest">{item.name}</h4>
                    <p className="text-xs text-brand-gray">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-6 border-t border-white/10">
              <div className="flex justify-between text-brand-gray text-sm">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-brand-gray text-sm">
                <span>Shipping</span>
                <span className="text-brand-gold uppercase text-[10px] font-bold tracking-widest">Complimentary</span>
              </div>
              <div className="flex justify-between text-xl font-bold pt-4 border-t border-white/5">
                <span>Total</span>
                <span className="text-brand-gold">${totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
