import React, { createContext, useContext, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [cart, setCart] = useLocalStorage('premium_cafe_cart', []);
  const [category, setCategory] = useState('all');

  const menuItems = [
    { id: 1, name: 'Iced Caramel Latte', category: 'coffee', price: 199, desc: 'Smooth espresso with sweet caramel syrup over cold milk.', img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=400' },
    { id: 2, name: 'Cappuccino', category: 'coffee', price: 169, desc: 'Classic double shot of espresso with balanced hot textured milk.', img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=400' },
    { id: 3, name: 'Mocha', category: 'coffee', price: 189, desc: 'Rich espresso combined with dark cocoa powder and velvety microfoam.', img: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?q=80&w=400' },
    { id: 4, name: 'Espresso', category: 'coffee', price: 129, desc: 'Bold, concentrated signature blend espresso pulled straight.', img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=400' },
    { id: 5, name: 'Almond Croissant', category: 'bakery', price: 149, desc: 'Flaky laminated pastry filled with sweet almond frangipane.', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=400' },
    { id: 6, name: 'Chocolate Ganache Tart', category: 'bakery', price: 179, desc: 'Crisp pastry base filled with luxurious melted Belgian chocolate.', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=400' }
  ];

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const clearCart = () => setCart([]);

  const filteredItems = category === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === category);

  return (
    <ShopContext.Provider value={{ items: filteredItems, category, setCategory, addToCart, clearCart, cart }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => useContext(ShopContext);