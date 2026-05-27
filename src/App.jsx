import React from "react";
import Navbar from "./components/Navbar/Navbar";
import DarkMode from "./components/Navbar/Darkmode";
import Hero from "./components/Hero/Hero";


const App = () => {
  return (
    <div>
      <Navbar />
     <Hero/>
    </div>
  );
};

export default App;