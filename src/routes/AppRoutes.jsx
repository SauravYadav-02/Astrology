import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Home from "../page/Home";
import About from "../page/About";
import Contect from "../page/Contect";
import Horoscope from "../page/Horoscope";
import Services from "../page/Services.jsx";
import Footer from "../page/Footer";
import ZodiacCard from "../components/ZodiacCard";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contect />} />
        <Route path="/horoscope" element={<Horoscope />}> 
          <Route path=":sign" element={<ZodiacCard/>} />
        </Route>
        <Route path="/services" element={<Services />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default AppRoutes;