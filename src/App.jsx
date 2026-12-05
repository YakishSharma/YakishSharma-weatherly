import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./App.css";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="page-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<div className="panel"><h1>Page not found</h1><p>Use the navigation links to return to Weatherly.</p></div>} />
        </Routes>
      </main>
      <footer className="footer">Weatherly · Current weather made simple</footer>
    </>
  );
}
