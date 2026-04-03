import React from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Portfolio from "../sections/Portfolio";
import FeaturedProjects from "../sections/FeaturedProjects";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Portfolio />
      <FeaturedProjects />
      <Footer />
    </>
  );
};

export default Home;
