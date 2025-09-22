import React from "react";
import "./styles.css";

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
