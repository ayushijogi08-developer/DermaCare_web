import React from 'react';
import { useReveal } from './hooks/useReveal';
import Header from './components/Header';
import Hero from './components/Hero';
import ConcernSelector from './components/ConcernSelector';
import Treatments from './components/Treatments';
import BeforeAfter from './components/BeforeAfter';
import Conditions from './components/Conditions';
import Doctor from './components/Doctor';
import Process from './components/Process';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useReveal();
  return (
    <div className="clinic-app">
      <Header />
      <main id="main-content">
        <Hero />
        <ConcernSelector />
        <Treatments />
        <BeforeAfter />
        <Conditions />
        <Doctor />
        <Process />
        <Reviews />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
