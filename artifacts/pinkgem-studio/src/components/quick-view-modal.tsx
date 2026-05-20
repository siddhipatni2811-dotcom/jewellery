import { motion, AnimatePresence } from "framer-motion";
import { X, Star, Ruler } from "lucide-react";
import { Button } from "@/components/ui/button";

interface QuickViewModalProps {
  product: any | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: any, e: React.MouseEvent) => void;
}

export function QuickViewModal({ product, isOpen, onClose, onAddToCart }: QuickViewModalProps) {
  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0a0a0f]/90 backdrop-blur-md z-[100] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#111118] border border-[#2a2a35] w-full max-w-4xl flex flex-col md:flex-row relative shadow-[0_0_50px_rgba(244,167,195,0.1)] overflow-hidden"
            >
              <button 
                onClick={onClose} 
                className="absolute top-4 right-4 z-10 text-[#a0a0b0] hover:text-[#f4a7c3] bg-[#0a0a0f]/50 backdrop-blur rounded-full p-2"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full md:w-1/2 aspect-square relative">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111118] via-transparent to-transparent md:hidden" />
              </div>

              <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-[#111118]">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-[#c9a96e] text-[#c9a96e]' : 'text-[#2a2a35]'}`} />
                  ))}
                  <span className="text-xs text-[#a0a0b0] ml-2 tracking-wider">({product.reviews} Reviews)</span>
                </div>

                <h2 className="font-serif text-3xl md:text-4xl text-[#f8f4f0] mb-2">{product.name}</h2>
                <p className="text-[#a0a0b0] text-sm uppercase tracking-[0.2em] mb-6">{product.category}</p>

                <div className="text-2xl text-[#f4a7c3] font-light mb-8">
                  ₹{product.price.toLocaleString()}
                </div>

                <div className="mb-8">
                  <div className="flex justify-between text-xs text-[#a0a0b0] uppercase tracking-wider mb-3">
                    <span>Select Size</span>
                    <button className="flex items-center gap-1 hover:text-[#f4a7c3]"><Ruler className="w-3 h-3" /> Size Guide</button>
                  </div>
                  <div className="flex gap-2">
                    {["6", "7", "8", "9"].map(size => (
                      <button key={size} className="w-10 h-10 border border-[#2a2a35] flex items-center justify-center text-sm text-[#f8f4f0] hover:border-[#f4a7c3] hover:text-[#f4a7c3] transition-colors">
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                  <Button 
                    onClick={(e) => onAddToCart(product, e)}
                    className="flex-1 bg-[#f4a7c3] text-[#0a0a0f] hover:bg-transparent hover:text-[#f4a7c3] border border-[#f4a7c3] uppercase tracking-widest h-12 rounded-none luxury-glow transition-all duration-300"
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
