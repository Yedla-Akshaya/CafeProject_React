import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ activePage, totalItemsCount, setIsCartOpen }) => {
  // Resets the window scroll to the top instantly when changing separate pages
  const handlePageReset = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-40 bg-[#0d0a08]/95 backdrop-blur-md border-b border-white/[0.02] px-8 md:px-20 py-8 flex justify-between items-center">
      <Link 
        to="/" 
        onClick={handlePageReset}
        className="text-base font-serif tracking-[0.4em] text-white font-medium hover:text-[#c49b76] transition-colors"
      >
        NOIR & NECTAR
      </Link>
      
      <div className="flex items-center gap-12">
        {/* Navigation Action Links with Menu access added */}
        <div className="hidden md:flex gap-12 text-xs uppercase tracking-[0.3em]">
          <Link 
            to="/" 
            onClick={handlePageReset}
            className={`transition-colors duration-200 cursor-pointer ${activePage === 'home' ? 'text-[#c49b76] font-medium' : 'text-[#a89f96] hover:text-white'}`}
          >
            Home
          </Link>
          <Link 
            to="/menu" 
            onClick={handlePageReset}
            className={`transition-colors duration-200 cursor-pointer ${activePage === 'menu' ? 'text-[#c49b76] font-medium' : 'text-[#a89f96] hover:text-white'}`}
          >
            Menu
          </Link>
          <Link 
            to="/about" 
            onClick={handlePageReset}
            className={`transition-colors duration-200 cursor-pointer ${activePage === 'about' ? 'text-[#c49b76] font-medium' : 'text-[#a89f96] hover:text-white'}`}
          >
            About
          </Link>
          <Link 
            to="/feedback" 
            onClick={handlePageReset}
            className={`transition-colors duration-200 cursor-pointer ${activePage === 'feedback' ? 'text-[#c49b76] font-medium' : 'text-[#a89f96] hover:text-white'}`}
          >
            Feedback
          </Link>
        </div>
        
        {/* Shopping Cart Toggle */}
        <button 
          onClick={() => setIsCartOpen(true)} 
          className="text-xs uppercase tracking-[0.2em] text-[#c49b76] hover:text-white transition-colors flex items-center gap-2 relative cursor-pointer focus:outline-none"
        >
          <span>Bag</span>
          <span className="font-mono text-[11px] bg-[#c49b76] text-[#0d0a08] px-1.5 py-0.5 rounded-full font-bold">
            {totalItemsCount}
          </span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;