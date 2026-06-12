import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <Router>
      <ShopProvider>
        <AppRoutes />
      </ShopProvider>
    </Router>
  );
}

export default App;