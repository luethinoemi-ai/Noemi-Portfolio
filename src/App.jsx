import { lazy, Suspense } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/layout/ScrollToTop";
import Hero from "./components/sections/Hero";
import QuickLinks from "./components/sections/QuickLinks";
// Angebot: später wieder einblenden
// import Offer from "./components/sections/Offer";
import About from "./components/sections/About";
import Progress from "./components/sections/Progress";
import Skills from "./components/sections/Skills";
import Motorcycle from "./components/sections/Motorcycle";
import Drawings from "./components/sections/Drawings";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
import Impressum from "./components/sections/Impressum";

const World = lazy(() => import("./pages/World"));

export default function App() {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <div key={pathname} className="page">
          <Suspense fallback={<div className="section" />}>
            <Routes>
              <Route path="/" element={<><Hero /><QuickLinks /></>} />
              <Route path="/about" element={<><About /><Progress /><Skills /></>} />
              <Route path="/motorcycle" element={<Motorcycle />} />
              <Route path="/drawings" element={<Drawings />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/impressum" element={<Impressum />} />
              <Route path="/world" element={<World />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
