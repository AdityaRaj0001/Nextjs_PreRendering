import React from "react";
import MiniCart from "./MiniCart";
import Link from "next/link";
import RandomProductLink from "./RandomLink";

type LayoutProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Layout({ children, className }: LayoutProps) {
  return (
    <div className={`h-screen flex flex-col ${className ?? ""}`}>
      {/* This is the shared header/navbar across the WHOLE site.
        It gets rendered only once and persists across page navigations.
      */}
      <header style={{ display: 'flex', justifyContent: 'space-between', padding: '20px', borderBottom: '1px solid #ddd' }}>
        <nav>
          {/* Logo and main links */} 
          <Link href="/">Home</Link> | <Link href="/profile/orders">Orders</Link> | <Link href="/about">About</Link> | <RandomProductLink/> 
        </nav>
        
        {/*
          The MiniCart is placed here. 
          It uses SWR for client-side fetching, working independently of the 
          page's SSG/SSR data.
        */}
        <MiniCart /> 
      </header>
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        {children}
      </main>

      <footer className="w-full border-t py-4 px-6">
        <div className="max-w-6xl mx-auto text-sm text-center">Footer placeholder</div>
      </footer>
    </div>
  );
}
