import Navbar from '@/components/Navbar';
import React from 'react';

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-svh">
      <Navbar />
      <main className="relative">{children}</main>
    </div>
  );
};

export default MainLayout;
