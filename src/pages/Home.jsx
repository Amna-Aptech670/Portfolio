import Hero from '@/components/Hero';
import React from 'react';
import About from './About';
import Projects from './Projects';
import Contact from './Contact';


const Home = () => {
  return (
    <div id="home">
      <Hero />
      <About />
      <Projects />
      <Contact />
    </div>
  );
};

export default Home;
