import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <Router>
      <div className="bg-black text-white">
        <Navbar />

        <Routes>
          {/* Home page → single page scroll style */}
          <Route
            path="/"
            element={
              <>
                <Home />
                <About />
                <Services />
                <Portfolio />
                <Contact />
              </>
            }
          />

          {/* Optional: Separate routes if you want individual pages */}
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}
