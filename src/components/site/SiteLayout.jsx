import React from 'react';
import Header from '@/components/site/Header';
import Footer from '@/components/site/Footer';

export default function SiteLayout({ children }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
