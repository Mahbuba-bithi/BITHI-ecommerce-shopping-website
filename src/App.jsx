import React from "react";
import Navbar from "./components/Navbar/Navbar";
import DarkMode from "./components/Navbar/Darkmode";
import Hero from "./components/Hero/Hero";
import Products from "./components/Products/products";
import TopProducts from "./components/TopProducts/TopProducts";
import Banner from "./components/Banner/Banner";
import Subscribe from "./components/Subscribe/Subscribe";
import Testimonial from "./components/Testimonial/Testimonial";
import Footer from "./components/Footer/Footer";




const App = () => {
  
  
  return (
    <div>
      <Navbar />
     <Hero/>
     <Products/>
     <TopProducts/>
     <Banner />
      <Subscribe/> 
      <Testimonial/>
      <Footer/>
      
    </div>
  );
};

export default App;