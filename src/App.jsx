import { Routes, Route } from "react-router-dom";
import "./App.css"  
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CampDetails from "./pages/CampDetails";
import Registration from "./pages/Registration";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/camp-details" element={<CampDetails />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;
