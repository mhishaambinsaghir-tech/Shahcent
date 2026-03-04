import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, ChevronDown } from 'lucide-react';
import { Product } from '../types';

export const Products = ({ onSelectProduct }: { onSelectProduct: (product: Product) => void }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [category, setCategory] = useState('all');

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setFilteredProducts(data);
      });
  }, []);

  useEffect(() => {
    let result = products.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (category !== 'all') {
      result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(result);
  }, [searchQuery, sortBy, category, products]);

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h1 className="text-5xl md:text-7xl font-serif mb-6">The Collection</h1>
        <p className="text-brand-gray tracking-[0.3em] uppercase text-sm">Explore our masterfully crafted scents</p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 border-b border-white/10 pb-8">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray" size={18} />
          <input 
            type="text" 
            placeholder="Search fragrances..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-brand-gold transition-colors"
          />
        </div>

        <div className="flex items-center space-x-8 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <div className="flex items-center space-x-2 shrink-0">
            <span className="text-[10px] uppercase tracking-widest text-brand-gray">Sort By:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-sm font-bold uppercase tracking-widest focus:outline-none cursor-pointer"
            >
              <option value="newest" className="bg-brand-black">Newest</option>
              <option value="price-low" className="bg-brand-black">Price: Low to High</option>
              <option value="price-high" className="bg-brand-black">Price: High to Low</option>
            </select>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <span className="text-[10px] uppercase tracking-widest text-brand-gray">Category:</span>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-transparent text-sm font-bold uppercase tracking-widest focus:outline-none cursor-pointer"
            >
              <option value="all" className="bg-brand-black">All</option>
              <option value="signature" className="bg-brand-black">Signature</option>
              <option value="premium" className="bg-brand-black">Premium</option>
              <option value="intense" className="bg-brand-black">Intense</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
        {filteredProducts.map((product, idx) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="group cursor-pointer"
            onClick={() => onSelectProduct(product)}
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-white/5 mb-6">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-brand-black/0 transition-colors duration-500"></div>
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-brand-black to-transparent">
                <button className="w-full py-3 bg-brand-gold text-brand-black font-bold uppercase tracking-widest text-xs">
                  View Details
                </button>
              </div>
            </div>
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-[0.3em] text-brand-gold mb-2">{product.category}</p>
              <h3 className="text-2xl font-serif mb-2">{product.name}</h3>
              <p className="text-brand-gray text-sm mb-4 line-clamp-1 px-4">{product.description}</p>
              <p className="text-xl font-medium">${product.price.toFixed(2)}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-40 text-center">
          <p className="text-brand-gray uppercase tracking-widest">No fragrances found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};
