import { useEffect, useRef, useState } from "react";
import { products, galleryImages, testimonials } from "@/lib/data";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ShoppingBag, Star, ArrowRight, Instagram, Play, Pause, Music, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartSidebar } from "@/components/cart-sidebar";
import { QuickViewModal } from "@/components/quick-view-modal";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<any[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<any | null>(null);
  
  const [flyingItem, setFlyingItem] = useState<{ id: number, x: number, y: number, image: string } | null>(null);
  const cartIconRef = useRef<HTMLButtonElement>(null);

  const handleAddToCart = (product: any, e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Animation logic
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    const cartRect = cartIconRef.current?.getBoundingClientRect();
    
    if (cartRect) {
      setFlyingItem({
        id: Date.now(),
        x: rect.left,
        y: rect.top,
        image: product.image
      });
      
      setTimeout(() => {
        setCart(prev => [...prev, product]);
        setFlyingItem(null);
        setCartOpen(true);
      }, 800);
    } else {
      setCart(prev => [...prev, product]);
      setCartOpen(true);
    }
    
    if (quickViewProduct) setQuickViewProduct(null);
  };

  return (
    <main className="relative min-h-screen bg-[#0a0a0f] overflow-hidden selection:bg-[#f4a7c3] selection:text-[#0a0a0f]">
      {/* Video Background */}
      <div className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-30 transition-opacity duration-1000"
        >
          <source src="/Close-up_sparkle_shots_of_jewellery_202605201456.mp4" type="video/mp4" />
        </video>
      </div>

      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} cart={cart} />
      <QuickViewModal 
        isOpen={!!quickViewProduct} 
        product={quickViewProduct} 
        onClose={() => setQuickViewProduct(null)} 
        onAddToCart={handleAddToCart}
      />

      {/* Flying Item Animation */}
      {flyingItem && cartIconRef.current && (
        <motion.div
          initial={{ x: flyingItem.x, y: flyingItem.y, scale: 1, opacity: 1 }}
          animate={{ 
            x: cartIconRef.current.getBoundingClientRect().left, 
            y: cartIconRef.current.getBoundingClientRect().top,
            scale: 0.1,
            opacity: 0
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed z-[9999] w-16 h-16 rounded-full overflow-hidden border-2 border-[#f4a7c3] pointer-events-none"
        >
          <img src={flyingItem.image} alt="" className="w-full h-full object-cover" />
        </motion.div>
      )}

      {/* Background Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#ff1493] opacity-5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#b76e79] opacity-5 rounded-full blur-[120px]" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 flex items-center justify-between px-8 py-6 mix-blend-difference bg-transparent text-[#f8f4f0]">
        <div className="font-serif text-xl tracking-widest text-white">PINKGEM</div>
        <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest text-[#a0a0b0]">
          <a href="#collections" className="hover:text-white transition-colors">Collections</a>
          <a href="#bestsellers" className="hover:text-white transition-colors">Best Sellers</a>
          <a href="#gallery" className="hover:text-white transition-colors">Gallery</a>
        </div>
        <button 
          ref={cartIconRef}
          onClick={() => setCartOpen(true)}
          className="relative group text-white"
        >
          <ShoppingBag className="w-5 h-5 transition-transform group-hover:scale-110" />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-[#f4a7c3] text-[#0a0a0f] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(244,167,195,0.5)]">
              {cart.length}
            </span>
          )}
        </button>
      </nav>

      {/* Floating Music Button */}
      <button className="fixed bottom-8 left-8 z-50 w-12 h-12 rounded-full border border-[#2a2a35] bg-[#111118]/80 backdrop-blur flex items-center justify-center text-[#f4a7c3] hover:bg-[#2a2a35] transition-colors group luxury-glow">
        <Music className="w-5 h-5 group-hover:animate-pulse" />
      </button>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center z-10 px-4">
        
        <div className="relative z-20 text-center mt-32 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.5 }}
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif mb-6 text-white pb-2" style={{ textShadow: '0 0 40px rgba(244,167,195,0.3)'}}>
              PinkGem Studio
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.8 }}
            className="text-lg md:text-2xl font-light tracking-[0.2em] text-[#f8f4f0] mb-12 uppercase"
          >
            Luxury Jewellery Crafted For Queens
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 3.1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Button onClick={() => document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })} variant="outline" className="px-8 py-6 rounded-none border-[#f4a7c3] text-[#f4a7c3] hover:bg-[#f4a7c3] hover:text-[#0a0a0f] tracking-widest uppercase transition-all duration-500 w-full sm:w-auto text-xs bg-transparent">
              Explore Collection
            </Button>
            <Button onClick={() => document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-6 rounded-none bg-[#f4a7c3] text-[#0a0a0f] hover:bg-transparent hover:text-[#f4a7c3] border border-[#f4a7c3] tracking-widest uppercase luxury-glow transition-all duration-500 w-full sm:w-auto text-xs">
              Shop Now
            </Button>
          </motion.div>
        </div>
        
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#a0a0b0]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4, duration: 1 }}
        >
          <span className="text-xs uppercase tracking-widest">Scroll to discover</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#a0a0b0] to-transparent animate-pulse" />
        </motion.div>
      </section>

      {/* Featured Collection */}
      <section id="collections" className="py-32 px-6 md:px-12 max-w-7xl mx-auto z-10 relative">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-[#f8f4f0] mb-4"
          >
            The Royal Collection
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            className="h-[1px] bg-[#f4a7c3]" 
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.slice(0, 3).map((product, idx) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              index={idx} 
              onQuickView={() => setQuickViewProduct(product)}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </section>

      {/* Horizontal Scroll New Arrivals */}
      <section className="py-24 bg-[#111118] relative z-10 overflow-hidden border-y border-[#2a2a35]">
        <div className="px-6 md:px-12 mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif text-[#f8f4f0] mb-2">New Arrivals</h2>
            <p className="text-[#a0a0b0] uppercase tracking-widest text-sm">Discover the latest creations</p>
          </div>
          <button className="text-[#f4a7c3] hover:text-[#f8f4f0] transition-colors flex items-center gap-2 uppercase tracking-widest text-xs">
            View All <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex overflow-x-auto gap-6 px-6 md:px-12 pb-8 snap-x snap-mandatory hide-scrollbar">
          {products.map((product) => (
            <div key={`new-${product.id}`} className="min-w-[280px] snap-center">
              <div className="aspect-square relative overflow-hidden group mb-4 border border-[#2a2a35]">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-[#0a0a0f]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <button onClick={() => setQuickViewProduct(product)} className="w-10 h-10 rounded-full bg-[#111118] text-[#f8f4f0] flex items-center justify-center hover:bg-[#f4a7c3] hover:text-[#0a0a0f] transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                  <button onClick={(e) => handleAddToCart(product, e)} className="w-10 h-10 rounded-full bg-[#111118] text-[#f8f4f0] flex items-center justify-center hover:bg-[#f4a7c3] hover:text-[#0a0a0f] transition-colors">
                    <ShoppingBag className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="font-serif text-lg text-[#f8f4f0]">{product.name}</h3>
              <p className="text-[#f4a7c3] tracking-wider text-sm mt-1">₹{product.price.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3D Carousel Parallax Section */}
      <section className="py-24 bg-[#0a0a0f] relative overflow-hidden flex flex-col items-center justify-center min-h-[70vh]">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-overlay" />
        
        <div className="relative z-10 w-full overflow-hidden flex gap-8 py-12 px-6">
          <motion.div 
            className="flex gap-8 items-center"
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
          >
            {[...products, ...products].map((p, i) => (
              <div key={i} className="min-w-[300px] h-[400px] relative group overflow-hidden border border-[#2a2a35]">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/20 to-transparent opacity-90" />
                <div className="absolute bottom-6 left-6 text-[#f8f4f0]">
                  <p className="font-serif text-2xl">{p.name}</p>
                  <p className="text-[#f4a7c3] text-sm tracking-wider mt-1">₹{p.price.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Showcase */}
      <section id="bestsellers" className="py-32 px-6 md:px-12 max-w-7xl mx-auto z-10 relative">
        <div className="flex flex-col items-center text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif text-[#f8f4f0] mb-4"
          >
            Curated Selections
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            className="h-[1px] bg-[#f4a7c3]" 
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              index={idx} 
              onQuickView={() => setQuickViewProduct(product)}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 bg-[#111118] relative z-10 border-y border-[#2a2a35]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif text-center mb-16 text-[#f8f4f0]"
          >
            Voices of Elegance
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {testimonials.map((t, i) => (
              <motion.div 
                key={t.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex flex-col items-center text-center p-8 border border-[#2a2a35] hover:border-[#f4a7c3] transition-colors duration-500 bg-[#0a0a0f] relative group"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[#111118] border border-[#2a2a35] rotate-45 group-hover:border-[#f4a7c3] transition-colors duration-500 flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#f4a7c3] rotate-45" />
                </div>
                <div className="flex gap-1 mb-6 mt-4 text-[#c9a96e]">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="font-serif text-lg italic text-[#a0a0b0] mb-8">"{t.content}"</p>
                <div className="mt-auto">
                  <p className="font-semibold text-[#f8f4f0] tracking-widest text-sm uppercase">{t.name}</p>
                  <p className="text-xs text-[#f4a7c3] mt-1">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-32 relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <Instagram className="w-8 h-8 text-[#f4a7c3] mb-4" />
          <h2 className="text-3xl md:text-4xl font-serif text-[#f8f4f0]">@PinkGemStudio</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.slice(0, 4).map((img, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="aspect-square relative overflow-hidden group border border-[#2a2a35]"
            >
              <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-[#0a0a0f]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                <Instagram className="w-8 h-8 text-[#f4a7c3]" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111118] pt-24 pb-12 px-6 border-t border-[#2a2a35] relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h3 className="font-serif text-3xl tracking-widest text-white mb-6 luxury-gradient">PINKGEM STUDIO</h3>
            <p className="text-[#a0a0b0] text-sm leading-relaxed max-w-md">
              Crafting extraordinary moments through unparalleled artistry. Every piece tells a story of elegance, power, and timeless beauty.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-lg mb-6 text-[#f4a7c3]">Explore</h4>
            <ul className="space-y-3 text-sm text-[#a0a0b0]">
              <li><a href="#" className="hover:text-white transition-colors">Collections</a></li>
              <li><a href="#" className="hover:text-white transition-colors">High Jewellery</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bridal</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gifts</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg mb-6 text-[#f4a7c3]">Newsletter</h4>
            <p className="text-sm text-[#a0a0b0] mb-4">Join our inner circle for exclusive releases.</p>
            <div className="flex relative">
              <input type="email" placeholder="Your Email" className="bg-transparent border-b border-[#2a2a35] focus:border-[#f4a7c3] outline-none px-0 py-2 text-sm w-full transition-colors rounded-none text-[#f8f4f0]" />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-[#a0a0b0] hover:text-[#f4a7c3] transition-colors">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between pt-8 border-t border-[#2a2a35] text-xs text-[#a0a0b0]">
          <p>© 2025 PinkGem Studio. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

    </main>
  );
}

// Interactive Product Card Component
function ProductCard({ product, index, onQuickView, onAddToCart }: { product: any, index: number, onQuickView: () => void, onAddToCart: (product: any, e: React.MouseEvent) => void }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="perspective-1000"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative bg-[#111118] border border-[#2a2a35] overflow-hidden hover:border-[#f4a7c3]/50 transition-colors duration-500 shadow-xl"
      >
        {product.discount > 0 && (
          <div className="absolute top-4 left-4 z-20 bg-[#ff1493] text-white text-[10px] font-bold px-3 py-1.5 uppercase tracking-wider rounded-none shadow-[0_0_15px_rgba(255,20,147,0.5)]">
            Save {product.discount}%
          </div>
        )}
        
        {/* Quick View Button on Hover */}
        <button 
          onClick={(e) => { e.stopPropagation(); onQuickView(); }}
          className="absolute top-4 right-4 z-20 w-10 h-10 bg-[#0a0a0f]/80 backdrop-blur border border-[#2a2a35] text-[#f8f4f0] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:border-[#f4a7c3] hover:text-[#f4a7c3]"
          style={{ transform: "translateZ(40px)" }}
        >
          <Eye className="w-4 h-4" />
        </button>
        
        <div className="aspect-[4/5] overflow-hidden relative bg-[#0a0a0f]" style={{ transform: "translateZ(30px)" }}>
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111118] via-transparent to-transparent opacity-90" />
        </div>

        <div className="p-6 relative z-20 bg-[#111118]" style={{ transform: "translateZ(50px)" }}>
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-[#c9a96e] text-[#c9a96e]' : 'text-[#2a2a35]'}`} />
            ))}
            <span className="text-[10px] text-[#a0a0b0] ml-2 tracking-wider">({product.reviews})</span>
          </div>
          
          <h3 className="font-serif text-xl text-[#f8f4f0] mb-2">{product.name}</h3>
          
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[#f4a7c3] font-light tracking-wider text-lg">₹{product.price.toLocaleString()}</span>
            {product.discount > 0 && (
              <span className="text-[#a0a0b0] text-xs line-through decoration-[#7f1d1d]">
                ₹{Math.floor(product.price * (1 + product.discount/100)).toLocaleString()}
              </span>
            )}
          </div>

          <div className="flex gap-3">
            <Button 
              onClick={(e) => onAddToCart(product, e)}
              className="flex-1 bg-transparent border border-[#2a2a35] text-[#f8f4f0] hover:border-[#f4a7c3] hover:text-[#f4a7c3] uppercase tracking-widest text-[10px] h-12 rounded-none transition-all duration-300"
            >
              Add to Cart
            </Button>
            <Button className="flex-1 bg-[#f4a7c3] text-[#0a0a0f] hover:bg-transparent hover:text-[#f4a7c3] border border-[#f4a7c3] uppercase tracking-widest text-[10px] h-12 rounded-none luxury-glow transition-all duration-300">
              Buy Now
            </Button>
          </div>
        </div>

        {/* Hover shimmer effect */}
        <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none z-30" style={{ transform: "translateZ(60px)" }} />
      </motion.div>
    </motion.div>
  );
}
