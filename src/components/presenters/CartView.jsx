import React from 'react';

const CartView = ({ isCartOpen, setIsCartOpen, cart, cartTotal, clearCart }) => {
  return (
    <div className={`fixed inset-0 z-50 transition-visibility duration-300 ${isCartOpen ? 'visible' : 'invisible'}`}>
      <div 
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0'}`}
        onClick={() => setIsCartOpen(false)}
      />
      
      <div className={`absolute right-0 top-0 h-full w-full max-w-md bg-[#120e0c] p-8 md:p-12 shadow-2xl flex flex-col justify-between transform transition-transform duration-300 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div>
          <div className="flex justify-between items-center pb-8 border-b border-white/[0.03]">
            <h2 className="text-xl font-serif text-white tracking-wide">Your Order</h2>
            <button onClick={() => setIsCartOpen(false)} className="text-xs uppercase tracking-widest text-[#8c8075] hover:text-white transition-colors">
              Close ✕
            </button>
          </div>

          {cart.length === 0 ? (
            <div className="py-20 text-center text-sm text-[#8c8075] font-light">
              Your order bag is completely empty.
            </div>
          ) : (
            <div className="divide-y divide-white/[0.02] max-h-[60vh] overflow-y-auto pr-2 mt-4">
              {cart.map((item) => (
                <div key={item.id} className="py-4 flex justify-between items-center gap-4">
                  <div className="flex items-center gap-4">
                    <img src={item.img} alt={item.name} className="w-12 h-16 object-cover bg-neutral-900" />
                    <div>
                      <h4 className="text-sm font-serif text-white">{item.name}</h4>
                      <span className="text-[11px] text-[#8c8075] font-mono">₹{item.price}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono text-[#a89f96]">Qty: {item.quantity}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-white/[0.03] pt-6 space-y-6">
            <div className="flex justify-between items-baseline">
              <span className="text-xs uppercase tracking-widest text-[#8c8075]">Subtotal</span>
              <span className="text-xl font-mono text-[#c49b76]">₹{cartTotal}</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => { clearCart(); setIsCartOpen(false); }}
                className="border border-white/10 text-xs uppercase tracking-widest py-4 hover:bg-white/5 transition-all text-[#8c8075]"
              >
                Clear Bag
              </button>
              <button 
                onClick={() => alert('Order dispatched securely.')}
                className="bg-[#c49b76] text-[#0d0a08] py-4 text-xs uppercase tracking-[0.25em] font-medium hover:bg-[#b38a65] transition-all"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartView;