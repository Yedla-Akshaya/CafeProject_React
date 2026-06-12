import React, { useState, useRef } from 'react';
import { useShop } from '../../context/ShopContext';
import Navbar from '../presenters/Navbar';
import MenuDisplay from '../presenters/MenuDisplay';
import CartView from '../presenters/CartView';

const MenuContainer = ({ activePage }) => {
  const { items, category, setCategory, addToCart, cart, clearCart } = useShop();
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // States for user comments and star ratings
  const [userComment, setUserComment] = useState('');
  const [starRating, setStarRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedbackError, setFeedbackError] = useState('');
  const [subscribeError, setSubscribeError] = useState('');
  
  const emailInputRef = useRef(null);

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (starRating === 0) {
      setFeedbackError('Please select a rating score before submitting.');
      return;
    }
    if (userComment.trim().length < 5) {
      setFeedbackError('Please provide a short comment about your experience (min 5 characters).');
      return;
    }

    setFeedbackError('');
    alert(`Review Submitted!\nRating: ${starRating} Stars\nComments: "${userComment}"`);
    setUserComment('');
    setStarRating(0);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    const emailValue = emailInputRef.current?.value || '';
    if (!emailValue.includes('@')) {
      setSubscribeError('Please enter a valid email address.');
    } else {
      setSubscribeError('');
      alert(`Subscribed successfully with: ${emailValue}`);
      if (emailInputRef.current) emailInputRef.current.value = '';
    }
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const totalItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="bg-[#0d0a08] text-[#eae3db] min-h-screen antialiased select-none font-sans relative overflow-x-hidden flex flex-col justify-between">
      <Navbar 
        activePage={activePage}
        totalItemsCount={totalItemsCount} 
        setIsCartOpen={setIsCartOpen} 
      />
      
      {/* Main Content Area dynamically switches out structural components based on URL path */}
      <main className="w-full flex-grow">
        <MenuDisplay 
          activePage={activePage}
          items={items}
          currentCategory={category}
          setCategory={setCategory}
          addToCart={addToCart}
          setIsCartOpen={setIsCartOpen}
          userComment={userComment}
          setUserComment={setUserComment}
          starRating={starRating}
          setStarRating={setStarRating}
          hoverRating={hoverRating}
          setHoverRating={setHoverRating}
          handleFeedbackSubmit={handleFeedbackSubmit}
          feedbackError={feedbackError}
          subscribeError={subscribeError}
          emailInputRef={emailInputRef}
          handleSubscribe={handleSubscribe}
        />
      </main>
      
      <CartView 
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
        cart={cart}
        cartTotal={cartTotal}
        clearCart={clearCart}
      />
    </div>
  );
};

export default MenuContainer;