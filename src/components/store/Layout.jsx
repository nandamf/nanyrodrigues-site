import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import MiniCart from './MiniCart';

export default function Layout() {
  return (
    <div className="min-h-screen bg-alabaster flex flex-col">
      <Header />
      <MiniCart />
      <main className="flex-1 pt-[64px]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}