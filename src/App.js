import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Categories from "./components/Categories";
import RecipesGrid from "./components/RecipesGrid";
import Footer from "./components/Footer";
import "./styles.css";

function App() {
  return (
    <div>
      <Navbar />
      <Home />
      <Categories />
      <RecipesGrid />
      <Footer />
    </div>
  );
}

export default App;
