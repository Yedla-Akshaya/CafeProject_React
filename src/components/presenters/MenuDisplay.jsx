import React from 'react';

const MenuDisplay = ({ 
  activePage, items, currentCategory, setCategory, addToCart, setIsCartOpen, 
  userComment, setUserComment, starRating, setStarRating, hoverRating, setHoverRating, 
  handleFeedbackSubmit, feedbackError, subscribeError, emailInputRef, handleSubscribe 
}) => {

  const expandedItems = [
    { 
      id: 'c1', 
      name: 'Signature Espresso', 
      category: 'coffee', 
      price: 180, 
      desc: 'Pure single-origin Arabica pull with rich crema and deep cocoa notes.', 
      img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80' 
    },
    { 
      id: 'c2', 
      name: 'Noir Cold Brew', 
      category: 'coffee', 
      price: 220, 
      desc: 'Steeped for 18 hours, serving a crisp body with natural hints of black cherry.', 
      img: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=600&q=80' 
    },
    { 
      id: 'c3', 
      name: 'Velvet Macchiato', 
      category: 'coffee', 
      price: 240, 
      desc: 'Rich espresso layers cut with small batches of steam-textured microfoam.', 
      img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80' 
    },
    { 
      id: 'c4', 
      name: 'Smoked Charcoal Cortado', 
      category: 'coffee', 
      price: 230, 
      desc: 'Dense espresso and warm textured milk infused with charcoal extract.', 
      img: 'https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&w=600&q=80' 
    },
    { 
      id: 'c5', 
      name: 'Rose Nectar Latte', 
      category: 'coffee', 
      price: 250, 
      desc: 'Gentle espresso laced with organic rosewater syrup and wild honey bloom.', 
      img: 'https://images.unsplash.com/photo-1517701553060-d518be11d3a9?auto=format&fit=crop&w=600&q=80' 
    },
    { 
      id: 'b1', 
      name: 'Butter Croissant', 
      category: 'bakery', 
      price: 140, 
      desc: 'Flaky pastry layers folded meticulously with churned French butter.', 
      img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80' 
    },
    { 
      id: 'b2', 
      name: 'Pain au Chocolat', 
      category: 'bakery', 
      price: 160, 
      desc: 'Crisp layered dough surrounding rows of rich 70% dark Belgian chocolate.', 
      img: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=600&q=80' 
    },
    { 
      id: 'b3', 
      name: 'Almond Frangipane Tart', 
      category: 'bakery', 
      price: 190, 
      desc: 'Sweet pastry shell loaded with creamy roasted almond custard.', 
      img: 'https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80' 
    },
    { 
      id: 'b4', 
      name: 'Blueberry Glaze Scone', 
      category: 'bakery', 
      price: 150, 
      desc: 'Crumbly golden bake bursting with fresh organic wild berries.', 
      img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80' 
    },
    { 
      id: 'b5', 
      name: 'Pistachio Cruffin', 
      category: 'bakery', 
      price: 210, 
      desc: 'Flaky croissant-muffin cross format filled with roasted pistachio cream.', 
      img: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=600&q=80' 
    }
  ];

  const dynamicReviews = [
    { id: 1, guest: "Aria Sharma", rating: 5, note: "The Noir Cold Brew has an incredible cherry finish. Best minimalist cafe workspace around." },
    { id: 2, guest: "Karan Malhotra", rating: 5, note: "Unmatched flakiness on the laminated butter croissants. A masterclass in baking." },
    { id: 3, guest: "Rohan Das", rating: 4, note: "Smooth charcoal cortado balance was exceptional. Crisp ambiance." }
  ];

  const displayList = items && items.length > 4 ? items : expandedItems;
  
  const coffeeItems = displayList.filter(item => item.category === 'coffee');
  const bakeryItems = displayList.filter(item => item.category === 'bakery');

  return (
    <div className="bg-[#0d0a08] min-h-screen flex flex-col justify-between pt-28 text-[#f7f3ee]">
      
      {/* ================= VIEW 1: HOME SCREEN ================= */}
      {activePage === 'home' && (
        <section className="flex-grow flex items-center min-h-[calc(100vh-112px)] w-full relative overflow-hidden">
          <div className="max-w-7xl mx-auto w-full px-12 md:px-24 py-12 grid grid-cols-1 lg:grid-cols-12 items-center z-10">
            <div className="space-y-6 lg:col-span-8">
              <p className="text-xs uppercase tracking-[0.6em] text-[#c49b76] font-mono font-medium">Purely Artisan.</p>
              <h1 className="text-6xl md:text-7xl xl:text-8xl font-serif font-normal leading-[1.1] tracking-tight text-white">
                Experience <span className="text-[#c49b76] italic font-light">Noir & Nectar</span>
              </h1>
              <p className="text-[#a89f96] text-sm md:text-base font-light max-w-md leading-relaxed">
                Handcrafted premium brews and daily baked artisan goods. Focused entirely on patience, quality, and origin.
              </p>
            </div>
          </div>
          <div className="absolute right-0 bottom-0 top-0 w-full lg:w-[40vw] hidden lg:block bg-[#17120f]">
            <img 
              src="https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=800&q=80" 
              alt="Corner Coffee Profile" 
              className="w-full h-full object-cover brightness-75 border-l border-white/[0.02]" 
            />
          </div>
        </section>
      )}

      {/* ================= VIEW 2: EXPANDED EDITORIAL LOOKBOOK MENU (FULL SCREEN VALUE) ================= */}
      {activePage === 'menu' && (
        <section className="w-full px-12 md:px-24 py-28 flex-grow flex flex-col justify-center max-w-7xl mx-auto">
          
          {/* Broad Spacious Menu Title Header */}
          <div className="text-center space-y-5 mb-36">
            <span className="text-xs uppercase tracking-[0.6em] text-[#c49b76] block font-mono font-medium">The Menu Journal</span>
            <h2 className="text-4xl md:text-5xl xl:text-6xl font-serif font-light tracking-wide text-white">Curated Collections</h2>
            
            <div className="flex justify-center items-center gap-16 pt-6 text-xs uppercase tracking-[0.4em] mx-auto max-w-md">
              {['all', 'coffee', 'bakery'].map((cat) => (
                <div key={cat} className="w-24 text-center">
                  <button
                    onClick={() => setCategory(cat)}
                    className={`pb-2 transition-all font-light tracking-widest uppercase cursor-pointer focus:outline-none text-xs w-full block ${
                      currentCategory === cat 
                        ? 'text-[#c49b76] border-b border-[#c49b76]' 
                        : 'text-[#544b43] hover:text-[#a89f96] border-b border-transparent'
                    }`}
                  >
                    {cat}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Expanded Spacing Matrix Stack */}
          <div className="space-y-48 w-full">
            
            {/* BLOCK A: COFFEE BEVERAGES */}
            {(currentCategory === 'all' || currentCategory === 'coffee') && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 xl:gap-32 items-center w-full">
                
                {/* Full Scale Column Visual Anchor */}
                <div className="lg:col-span-5 order-2 lg:order-1 w-full">
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#14100e]">
                    <img 
                      src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80" 
                      alt="Coffee Roastery View" 
                      className="w-full h-full object-cover opacity-85 brightness-90 transition-all duration-700 hover:scale-[1.01]"
                    />
                  </div>
                </div>

                {/* Extended Unboxed Menu Content List Row */}
                <div className="lg:col-span-7 order-1 lg:order-2 space-y-16 w-full">
                  <div className="space-y-3">
                    <span className="text-xs uppercase tracking-[0.5em] text-[#c49b76] font-mono block">Volume I</span>
                    <h3 className="text-3xl md:text-4xl font-serif font-light text-white tracking-wide">Coffee Extractions</h3>
                  </div>
                  <div className="space-y-10">
                    {coffeeItems.map((item) => (
                      <div key={item.id} className="group flex justify-between items-start border-b border-white/[0.03] pb-8 gap-8">
                        <div className="space-y-2 max-w-xl">
                          <h4 className="text-xl font-serif font-normal text-white group-hover:text-[#c49b76] transition-colors">{item.name}</h4>
                          <p className="text-sm text-[#a89f96] font-light leading-relaxed">{item.desc}</p>
                        </div>
                        <div className="text-right space-y-4 shrink-0">
                          <span className="block font-mono text-base text-[#c49b76] font-medium">₹{item.price}</span>
                          <button 
                            onClick={() => { addToCart(item); setIsCartOpen(true); }}
                            className="text-xs uppercase tracking-[0.2em] text-[#8c8075] hover:text-white block ml-auto focus:outline-none cursor-pointer border-b border-transparent hover:border-white pb-0.5 transition-all"
                          >
                            + Add Item
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* BLOCK B: BAKERY & PASTRIES */}
            {(currentCategory === 'all' || currentCategory === 'bakery') && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 xl:gap-32 items-center w-full">
                
                {/* Extended Unboxed Menu Content List Row */}
                <div className="lg:col-span-7 space-y-16 w-full">
                  <div className="space-y-3">
                    <span className="text-xs uppercase tracking-[0.5em] text-[#c49b76] font-mono block">Volume II</span>
                    <h3 className="text-3xl md:text-4xl font-serif font-light text-white tracking-wide">Laminated Pastry</h3>
                  </div>
                  <div className="space-y-10">
                    {bakeryItems.map((item) => (
                      <div key={item.id} className="group flex justify-between items-start border-b border-white/[0.03] pb-8 gap-8">
                        <div className="space-y-2 max-w-xl">
                          <h4 className="text-xl font-serif font-normal text-white group-hover:text-[#c49b76] transition-colors">{item.name}</h4>
                          <p className="text-sm text-[#a89f96] font-light leading-relaxed">{item.desc}</p>
                        </div>
                        <div className="text-right space-y-4 shrink-0">
                          <span className="block font-mono text-base text-[#c49b76] font-medium">₹{item.price}</span>
                          <button 
                            onClick={() => { addToCart(item); setIsCartOpen(true); }}
                            className="text-xs uppercase tracking-[0.2em] text-[#8c8075] hover:text-white block ml-auto focus:outline-none cursor-pointer border-b border-transparent hover:border-white pb-0.5 transition-all"
                          >
                            + Add Item
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Full Scale Column Visual Anchor */}
                <div className="lg:col-span-5 w-full">
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#14100e]">
                    <img 
                      src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80" 
                      alt="Artisan Pastry Prep" 
                      className="w-full h-full object-cover opacity-85 brightness-90 transition-all duration-700 hover:scale-[1.01]"
                    />
                  </div>
                </div>

              </div>
            )}

          </div>
        </section>
      )}

      {/* ================= VIEW 3: ABOUT SCREEN ================= */}
      {activePage === 'about' && (
        <section className="flex-grow flex items-center min-h-[calc(100vh-112px)] max-w-7xl mx-auto w-full px-12 md:px-24 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-16 lg:gap-24 w-full">
            <div className="space-y-8 lg:col-span-7">
              <span className="text-xs uppercase tracking-[0.6em] text-[#c49b76] block font-mono font-medium">Our Story</span>
              <h2 className="text-4xl md:text-6xl font-serif font-light leading-[1.1] text-white tracking-tight">
                Slow Roasted Coffee & <br />
                <span className="text-[#c49b76] italic">Laminated Bakery Crafts</span>
              </h2>
              <div className="w-16 h-[1px] bg-[#c49b76]"></div>
              <div className="space-y-6 text-sm md:text-base text-[#a89f96] font-light leading-relaxed max-w-2xl">
                <p>
                  At Noir & Nectar, our roasting philosophy centers completely on patience. We source individual micro-lots from sustainable farms, bringing forward natural notes of dark cocoa, warm forest honey, and clean citrus blooms.
                </p>
                <p className="text-[#8c8075] text-xs md:text-sm">
                  Every single morning, our master bakers fold premium churned French butter into fine pastry layers, baking fresh golden croissants and rich chocolate tarts right as the first espresso extraction sequence is initiated.
                </p>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end lg:col-span-5">
              <div className="w-full max-w-xs md:max-w-sm aspect-[3/4] overflow-hidden bg-[#17120f]">
                <img 
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=600&q=80" 
                  alt="Artisan Roasting Craft" 
                  className="w-full h-full object-cover brightness-90"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================= VIEW 4: FEEDBACK & RATING SYSTEM ================= */}
      {activePage === 'feedback' && (
        <section className="flex-grow flex items-center min-h-[calc(100vh-112px)] max-w-7xl mx-auto w-full px-12 md:px-24 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center w-full">
            
            <div className="hidden lg:block lg:col-span-4">
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#17120f]">
                <img 
                  src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80" 
                  alt="Cafe interior mood lighting" 
                  className="w-full h-full object-cover brightness-90 opacity-80"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-16 lg:col-span-8 items-start w-full">
              <form onSubmit={handleFeedbackSubmit} className="space-y-8">
                <div className="space-y-3">
                  <h4 className="text-xs uppercase tracking-[0.4em] text-[#c49b76] font-mono font-medium">Guest Book</h4>
                  <h2 className="text-3xl md:text-4xl font-serif font-light text-white leading-tight">Rate Your Visit</h2>
                </div>

                <div className="space-y-3">
                  <label className="block text-xs uppercase tracking-[0.2em] text-[#a89f96] font-mono">Service Experience</label>
                  <div className="flex items-center gap-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setStarRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="text-3xl transition-all duration-150 transform hover:scale-110 cursor-pointer focus:outline-none"
                        style={{ color: star <= (hoverRating || starRating) ? '#c49b76' : '#231c18' }}
                      >
                        ★
                      </button>
                    ))}
                    {starRating > 0 && (
                      <span className="text-xs uppercase tracking-wider text-[#c49b76] font-mono ml-2 font-semibold">
                        ({starRating} / 5)
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="block text-xs uppercase tracking-[0.2em] text-[#a89f96] font-mono">Detailed Comments</label>
                  <textarea
                    value={userComment}
                    onChange={(e) => setUserComment(e.target.value)}
                    placeholder="Describe the environment, flavor notes, or service quality..."
                    className="w-full bg-transparent border-b border-[#261f1b] focus:border-[#c49b76] py-3 text-base focus:outline-none h-28 resize-none transition-colors text-white font-light placeholder-[#544b43]"
                  />
                  <div className="flex justify-between items-center pt-2">
                    <p className="text-sm text-red-400 font-light tracking-wide">{feedbackError || ' '}</p>
                    <button type="submit" className="text-xs uppercase tracking-[0.3em] bg-[#c49b76] text-[#0d0a08] px-8 py-4 font-semibold hover:bg-white hover:text-black transition-all cursor-pointer focus:outline-none">
                      Post Review
                    </button>
                  </div>
                </div>
              </form>

              <form onSubmit={handleSubscribe} className="space-y-8 sm:border-l sm:border-white/[0.04] sm:pl-12 w-full self-start">
                <div className="space-y-3">
                  <h4 className="text-xs uppercase tracking-[0.4em] text-[#c49b76] font-mono font-medium">Newsletter</h4>
                  <h2 className="text-3xl font-serif font-light text-white leading-tight">Join the Club</h2>
                  <p className="text-sm text-[#8c8075] font-light leading-relaxed">
                    Get regular structural logs on special origin arrivals, roasting metrics, and member perks.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center border-b border-[#261f1b] focus-within:border-[#c49b76] transition-colors pb-3 pt-2">
                    <input 
                      type="text" 
                      ref={emailInputRef} 
                      placeholder="Enter your email address" 
                      className="w-full bg-transparent text-base text-white focus:outline-none py-1 font-light placeholder-[#544b43]" 
                    />
                    <button type="submit" className="text-xs uppercase tracking-widest text-[#c49b76] ml-4 font-mono font-semibold hover:text-white transition-colors cursor-pointer focus:outline-none">
                      Join
                    </button>
                  </div>
                  <p className="text-xs text-red-400 font-light tracking-wide">{subscribeError || ' '}</p>
                </div>
              </form>
            </div>

          </div>
        </section>
      )}

      {/* ================= FIXED UTILITY FOOTER BLOCK ================= */}
      <div className="w-full mt-8">
        <section className="w-full px-12 md:px-24 py-12 border-t border-white/[0.02] bg-[#090706]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left max-w-7xl mx-auto text-xs">
            <div className="space-y-1">
              <h4 className="uppercase tracking-[0.3em] text-[#c49b76] font-mono font-medium">Our Roastery</h4>
              <p className="text-[#a89f96] font-light leading-relaxed">104 Coffee Boulevard, Industrial Square, Hyd, TS, India</p>
            </div>
            <div className="space-y-1">
              <h4 className="uppercase tracking-[0.3em] text-[#c49b76] font-mono font-medium">Hours</h4>
              <p className="text-[#a89f96] font-light leading-relaxed">Mon – Fri: 07:00 AM – 09:00 PM | Sat – Sun: 08:00 AM – 10:00 PM</p>
            </div>
            <div className="space-y-1">
              <h4 className="uppercase tracking-[0.3em] text-[#c49b76] font-mono font-medium">Connect</h4>
              <p className="text-[#a89f96] font-light leading-relaxed">Phone: +91 98765 43210 | Email: hello@noirandnectar.com</p>
            </div>
          </div>
        </section>

        <footer className="py-6 border-t border-white/[0.02] text-center text-[#544b43] text-[10px] tracking-[0.35em] uppercase font-light w-full px-12 md:px-24 flex flex-col sm:flex-row justify-between items-center gap-4 bg-[#0d0a08]">
          <div>© 2026 Noir & Nectar Co.</div>
          <div className="flex gap-8 text-[#706357] font-medium">
            <span>Free Delivery Over ₹249</span>
            <span>Fresh & Fast Processing</span>
          </div>
        </footer>
      </div>

    </div>
  );
};

export default MenuDisplay;