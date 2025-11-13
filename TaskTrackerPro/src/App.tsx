//import React, { useEffect, useState } from "react";
//import axios from "axios";
import Header from './components/Header/Header.tsx';
import Hero from './components/Hero/Hero.tsx';
import About from './components/About/About.tsx';
import Dashboard from './components/Dashboard/Dashboard.tsx';
import Footer from './components/Footer/Footer.tsx';

const App: React.FC = () => {
  
  return (
    <>
      <Header />
      <Hero />
      <main>
        <About />
        <Dashboard />
      </main>
      <Footer />
    </>
  );
};
export default App;
