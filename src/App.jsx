import { useState } from "react";
import Banner from "./components/Banner";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

function App() {
  const [searchQuery, setSearchQuery] = useState("best sellers");
  return (
    <>
      <div className="min-h-screen bg-gray-900">
        <NavBar handleSearch={(tern) => setSearchQuery(tern)} />
        <Banner />
        <Hero searchQuery={searchQuery} />
      </div>

      <Footer />
    </>
  );
}

export default App;
