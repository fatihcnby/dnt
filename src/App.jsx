import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Tips from "./components/Tips";
import Booking from "./components/Booking";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Services />
      <About />
      <Tips />
      <Booking />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default App;
