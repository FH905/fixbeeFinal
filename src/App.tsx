import React from 'react';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceDirectory from './components/ServiceDirectory';
import MapSection from './components/MapSection';
import Testimonials from './components/Testimonials';
import AiAssistant from './components/AiAssistant';

export default function App() {
  return (
    <AuthProvider>
      <div className="flex flex-col md:flex-row min-h-screen bg-base text-text-primary">
        <Navbar />
        <main className="flex-1 p-6 md:p-10 md:ml-60 flex flex-col gap-8 max-w-6xl mx-auto w-full">
          <Hero />
          <ServiceDirectory />
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 flex-grow">
            <MapSection />
            <Testimonials />
          </div>
        </main>
        <AiAssistant />
      </div>
    </AuthProvider>
  );
}