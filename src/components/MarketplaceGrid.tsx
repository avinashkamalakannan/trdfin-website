import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Star, Heart, CheckCircle2, ChevronDown } from 'lucide-react';

const categories = ['All', 'MacBooks', 'Windows Laptops', 'Workstations', 'Gaming Laptops', 'Tablets'];

type PriceDuration = 'monthly' | '6month' | 'yearly';
type SortOrder = 'none' | 'low-to-high' | 'high-to-low';

const products = [
  { id: 1, name: 'MacBook Pro M3 Max', category: 'MacBooks', priceMonthly: 450, price6Months: 400, priceYearly: 350, loc: 'New York, NY', vendor: 'ProGear Rentals', rating: 4.9, img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80' },
  { id: 2, name: 'Dell XPS 17 OLED', category: 'Windows Laptops', priceMonthly: 300, price6Months: 270, priceYearly: 240, loc: 'Los Angeles, CA', vendor: 'TechLend', rating: 4.8, img: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&q=80' },
  { id: 3, name: 'ThinkPad P1 Gen 6', category: 'Workstations', priceMonthly: 380, price6Months: 350, priceYearly: 310, loc: 'Austin, TX', vendor: 'Enterprise IT', rating: 4.7, img: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=80' },
  { id: 4, name: 'Razer Blade 16', category: 'Gaming Laptops', priceMonthly: 400, price6Months: 360, priceYearly: 320, loc: 'Chicago, IL', vendor: 'GameRig', rating: 4.9, img: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800&q=80' },
  { id: 5, name: 'MacBook Air M3', category: 'MacBooks', priceMonthly: 150, price6Months: 135, priceYearly: 120, loc: 'Miami, FL', vendor: 'MacRental', rating: 5.0, img: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=80' },
  { id: 6, name: 'iPad Pro M4', category: 'Tablets', priceMonthly: 120, price6Months: 105, priceYearly: 90, loc: 'Seattle, WA', vendor: 'TechLend', rating: 4.9, img: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80' },
  { id: 7, name: 'ASUS ROG Zephyrus', category: 'Gaming Laptops', priceMonthly: 350, price6Months: 315, priceYearly: 280, loc: 'Denver, CO', vendor: 'GameRig', rating: 4.8, img: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80' },
  { id: 8, name: 'HP ZBook Fury', category: 'Workstations', priceMonthly: 420, price6Months: 380, priceYearly: 340, loc: 'Boston, MA', vendor: 'Enterprise IT', rating: 4.9, img: 'https://images.unsplash.com/photo-1537498425277-c283d32ef9db?w=800&q=80' },
  { id: 9, name: 'Surface Laptop Studio', category: 'Windows Laptops', priceMonthly: 250, price6Months: 225, priceYearly: 200, loc: 'San Francisco, CA', vendor: 'TechLend', rating: 4.7, img: 'https://images.unsplash.com/photo-1633113093730-47449a1a9c6e?w=800&q=80' },
];

const ProductCard = ({ product, globalDuration, index }: { product: typeof products[0], globalDuration: PriceDuration, index: number }) => {
  const [localDuration, setLocalDuration] = useState<PriceDuration>(globalDuration);

  // Sync with global duration changes if the user uses the top controls
  useEffect(() => {
    setLocalDuration(globalDuration);
  }, [globalDuration]);

  const displayPrice = localDuration === 'monthly' ? product.priceMonthly : localDuration === '6month' ? product.price6Months : product.priceYearly;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: (index % 3) * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] cursor-pointer group flex flex-col"
    >
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100 flex-shrink-0">
        <img 
          src={product.img} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2.5 rounded-full text-slate-400 hover:text-pink-500 hover:bg-white shadow-sm transition-all z-10">
          <Heart size={18} />
        </button>
        <div className="absolute top-4 left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm z-10 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          Available Now
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start gap-4 mb-2">
          <h4 className="text-lg font-bold leading-tight text-slate-900 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h4>
        </div>
        <p className="text-sm text-slate-500 mb-4 font-medium flex items-center justify-between">
          <span>{product.category}</span>
          <span className="text-xs px-2 py-0.5 bg-slate-100 rounded-full">{product.loc}</span>
        </p>
        
        <div className="mt-auto">
          <div className="mb-4 flex justify-between items-end">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-blue-600">${displayPrice}/mo</span>
            </div>
            
            <select 
              value={localDuration}
              onChange={(e) => setLocalDuration(e.target.value as PriceDuration)}
              className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-lg px-2.5 py-1.5 outline-none focus:border-blue-500 hover:border-slate-300 transition-colors cursor-pointer shadow-sm appearance-none"
              style={{ backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%2394A3B8%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right .7rem top 50%', backgroundSize: '.65rem auto', paddingRight: '2rem' }}
            >
              <option value="monthly">Monthly Plan</option>
              <option value="6month">6-Month Plan</option>
              <option value="yearly">Yearly Plan</option>
            </select>
          </div>

          <div className="flex justify-between items-center pt-4 border-t border-slate-100 mb-5">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 flex-shrink-0" />
              <span className="text-sm font-semibold text-slate-700 flex items-center gap-1">
                {product.vendor}
                <CheckCircle2 size={14} className="text-blue-500" />
              </span>
            </div>
            <div className="flex items-center gap-1 font-bold text-sm text-slate-700">
              <Star size={14} className="fill-amber-400 text-amber-400" />
              {product.rating}
            </div>
          </div>
          
          <button className="w-full bg-slate-50 hover:bg-[#063994] text-slate-700 hover:text-white border border-slate-200 hover:border-[#063994] py-3 rounded-xl font-bold transition-all duration-300">
            Rent Now
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export const MarketplaceGrid = React.forwardRef<HTMLDivElement, any>((props, ref) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [priceDuration, setPriceDuration] = useState<PriceDuration>('monthly');
  const [sortOrder, setSortOrder] = useState<SortOrder>('none');
  const [isSortOpen, setIsSortOpen] = useState(false);

  const filteredAndSortedProducts = useMemo(() => {
    // Filter
    let result = products.filter(p => activeCategory === 'All' || p.category === activeCategory);

    // Sort
    if (sortOrder !== 'none') {
      result = [...result].sort((a, b) => {
        const priceA = priceDuration === 'monthly' ? a.priceMonthly : priceDuration === '6month' ? a.price6Months : a.priceYearly;
        const priceB = priceDuration === 'monthly' ? b.priceMonthly : priceDuration === '6month' ? b.price6Months : b.priceYearly;
        
        return sortOrder === 'low-to-high' ? priceA - priceB : priceB - priceA;
      });
    }
    
    return result;
  }, [activeCategory, priceDuration, sortOrder]);

  return (
    <div 
      className="w-full h-full bg-white text-slate-900 font-sans overflow-y-auto overflow-x-hidden relative scroll-smooth"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      ref={ref}
    >
      {/* Subtle Background Gradient for Premium feel */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 pointer-events-none" />

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 px-8 py-5">
        <div className="flex justify-between items-center gap-8 mb-6">
          <h2 className="text-2xl font-extrabold tracking-tight">
            Marketplace<span className="text-blue-600">.</span>
          </h2>
          
          <div className="flex-1 max-w-2xl relative group">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search premium tech, laptops, workstations..." 
              className="w-full bg-slate-100/50 border border-slate-200 rounded-full py-3 px-12 text-sm text-slate-700 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm"
            />
          </div>
          
          <div className="flex gap-4">
            <button className="px-5 py-2.5 font-semibold text-slate-600 hover:text-slate-900 transition-colors">Sign In</button>
            <button className="px-6 py-2.5 font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-transform hover:-translate-y-0.5 shadow-md">
              Start Renting
            </button>
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
          {categories.map((cat) => (
            <button 
              key={cat} 
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 border rounded-full whitespace-nowrap text-sm font-medium transition-all shadow-sm ${
                activeCategory === cat 
                  ? 'bg-slate-900 text-white border-slate-900' 
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
        {/* Filter & Sort Controls */}
        <div className="flex justify-between items-center pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2 bg-slate-100/80 p-1 rounded-lg">
            <button 
              onClick={() => setPriceDuration('monthly')}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${priceDuration === 'monthly' ? 'bg-white shadow text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setPriceDuration('6month')}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${priceDuration === '6month' ? 'bg-white shadow text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              6 Months
            </button>
            <button 
              onClick={() => setPriceDuration('yearly')}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${priceDuration === 'yearly' ? 'bg-white shadow text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Yearly
            </button>
          </div>
          
          <div className="relative">
            <button 
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 transition-colors"
            >
              Sort by: {sortOrder === 'none' ? 'Featured' : sortOrder === 'low-to-high' ? 'Price: Low to High' : 'Price: High to Low'}
              <ChevronDown size={16} className={`text-slate-400 transition-transform ${isSortOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isSortOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden z-20">
                <button 
                  onClick={() => { setSortOrder('none'); setIsSortOpen(false); }}
                  className={`w-full text-left px-4 py-3 text-sm hover:bg-slate-50 transition-colors ${sortOrder === 'none' ? 'font-bold text-blue-600 bg-blue-50/50' : 'text-slate-700'}`}
                >
                  Featured
                </button>
                <button 
                  onClick={() => { setSortOrder('low-to-high'); setIsSortOpen(false); }}
                  className={`w-full text-left px-4 py-3 text-sm hover:bg-slate-50 transition-colors ${sortOrder === 'low-to-high' ? 'font-bold text-blue-600 bg-blue-50/50' : 'text-slate-700'}`}
                >
                  Price: Low to High
                </button>
                <button 
                  onClick={() => { setSortOrder('high-to-low'); setIsSortOpen(false); }}
                  className={`w-full text-left px-4 py-3 text-sm border-t border-slate-50 hover:bg-slate-50 transition-colors ${sortOrder === 'high-to-low' ? 'font-bold text-blue-600 bg-blue-50/50' : 'text-slate-700'}`}
                >
                  Price: High to Low
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="relative z-10 px-8 py-12 max-w-7xl mx-auto">
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <h1 className="text-5xl font-black tracking-tight mb-4 text-slate-900">
            Rent Top-Tier Tech.
          </h1>
          <p className="text-lg text-slate-500 font-medium">
            Discover premium laptops and workstations tailored for {activeCategory === 'All' ? 'your needs' : activeCategory.toLowerCase()}.
          </p>
        </div>
        
        {filteredAndSortedProducts.length === 0 ? (
          <div className="text-center py-20 text-slate-500 font-medium">
            No products found for this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAndSortedProducts.map((product, idx) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                globalDuration={priceDuration} 
                index={idx} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
});

MarketplaceGrid.displayName = 'MarketplaceGrid';
