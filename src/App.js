import React from "react";
import "./App.css";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { FocusAreas } from "./components/FocusAreas";
import { Philosophy } from "./components/Philosophy";
import { StatsSection } from "./components/StatsSection";
import { VisionSection } from "./components/VisionSection";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="App">
      <div className="noise-overlay" />
      <Header />
      <main>
        <HeroSection />
        <FocusAreas />
        <Philosophy />
        <StatsSection />
        <VisionSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
