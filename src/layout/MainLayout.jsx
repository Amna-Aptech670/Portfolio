import Navbar from '@/components/Navbar';
import React from 'react';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div className="min-h-svh">
      <Navbar />
      <main className="relative">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
