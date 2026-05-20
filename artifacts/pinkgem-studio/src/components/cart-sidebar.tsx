import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: any[];
}

export function CartSidebar({ isOpen, onClose, cart }: CartSidebarProps) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0a0a0f]/80 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[#111118] border-l border-[#2a2a35] z-[101] flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between p-6 border-b border-[#2a2a35]">
              <h2 className="font-serif text-2xl text-[#f8f4f0] flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-[#f4a7c3]" />
                Your Cart
              </h2>
              <button onClick={onClose} className="text-[#a0a0b0] hover:text-[#f4a7c3] transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-[#a0a0b0] gap-4">
                  <ShoppingBag className="w-12 h-12 opacity-20" />
                  <p>Your cart is empty</p>
                  <Button onClick={onClose} variant="outline" className="mt-4 border-[#2a2a35] text-[#f8f4f0] hover:border-[#f4a7c3] hover:text-[#f4a7c3]">
                    Continue Shopping
                  </Button>
                </div>
              ) : (
                cart.map((item, i) => (
                  <div key={i} className="flex gap-4 border border-[#2a2a35] p-3 bg-[#0a0a0f] relative group">
                    <img src={item.image} alt={item.name} className="w-24 h-24 object-cover" />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif text-[#f8f4f0]">{item.name}</h3>
                        <p className="text-[#f4a7c3] text-sm mt-1">₹{item.price.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-3 border border-[#2a2a35] w-fit">
                        <button className="p-1 text-[#a0a0b0] hover:text-[#f4a7c3]"><Minus className="w-3 h-3" /></button>
                        <span className="text-xs w-4 text-center">1</span>
                        <button className="p-1 text-[#a0a0b0] hover:text-[#f4a7c3]"><Plus className="w-3 h-3" /></button>
                      </div>
                    </div>
                    <button className="absolute top-3 right-3 text-[#a0a0b0] hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-[#2a2a35] bg-[#0a0a0f]">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[#a0a0b0] uppercase tracking-widest text-sm">Total</span>
                  <span className="font-serif text-2xl text-[#f8f4f0]">₹{total.toLocaleString()}</span>
                </div>
                <Button className="w-full bg-[#f4a7c3] text-[#0a0a0f] hover:bg-transparent hover:text-[#f4a7c3] border border-[#f4a7c3] uppercase tracking-widest h-14 rounded-none luxury-glow transition-all duration-300">
                  Checkout Securely
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
