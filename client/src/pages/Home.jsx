import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Ministries from '../components/Ministries';
import ScriptureDivider from '../components/ScriptureDivider';
import ServicesSection from '../components/ServicesSection';
import SermonsSection from '../components/SermonsSection';
import LiveStream from '../components/LiveStream';
import GiveSection from '../components/GiveSection';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <About />
      <Ministries />
      <ScriptureDivider />
      <ServicesSection />
      <SermonsSection />
      <LiveStream />
      <GiveSection />
    </div>
  );
};

export default Home;
