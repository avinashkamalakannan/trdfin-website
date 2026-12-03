import React from 'react';
import Hero from '../components/Hero';
import Clients from '../components/Clients';
import RecruitmentServices from '../components/RecruitmentServices';
import AboutUs from '../components/AboutUs';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';

const Home: React.FC = () => {
  return (
    <main>
      <Hero />
      <Clients />
      <RecruitmentServices />
      <AboutUs />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
    </main>
  );
};

export default Home;
