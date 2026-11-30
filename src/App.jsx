import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Approach from "./components/Approach";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  // A new object on every click, so picking the same service
  // twice still re-selects it in the form.
  const [requestedService, setRequestedService] = useState(null);

  const requestService = (title) =>
    setRequestedService({ title });

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <Services onRequestService={requestService} />
        <Approach />
        <About />
        <Contact requestedService={requestedService} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
