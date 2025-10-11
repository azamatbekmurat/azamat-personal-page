import React from "react";
import "./styles.css";
import { Header } from "./components/layout/Header";
import { MY_IMAGE } from "./data/site";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import  { Experience } from "./sections/Experience";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Footer } from "./components/layout/Footer";

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero myImage={MY_IMAGE} />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
