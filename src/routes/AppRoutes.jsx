import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MenuContainer from '../components/Containers/MenuContainer';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Route mapping for truly separate page displays */}
      <Route path="/" element={<MenuContainer activePage="home" />} />
      <Route path="/menu" element={<MenuContainer activePage="menu" />} />
      <Route path="/about" element={<MenuContainer activePage="about" />} />
      <Route path="/feedback" element={<MenuContainer activePage="feedback" />} />
      
      {/* Catch-all Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;