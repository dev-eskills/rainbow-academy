import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import Hero from './HeroSection';
import BuzzSection from '../components/BuzzSection';
import Curriculum from '../components/Curriculum';
import Wellbeing from '../components/Wellbeing';
import AdmissionGateway from '../components/AdmissionGateway';
import Gallery from '../components/Gallery';
import AboutSection from '../components/AboutSection';
import Stats from '../components/Stats';
import LearningSection from '../components/LearningSection';
import Vision from '../components/Vision';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const Home = () => {
  return (
    <main className="overflow-x-hidden">
      <Hero />
      <AboutSection/>
      <Stats/>
      <LearningSection/>
      <Vision/>
      {/* <BuzzSection /> */}
      <Curriculum />
      <Wellbeing />
      <Gallery/>
      <AdmissionGateway />
    </main>
  );
};

export default Home;