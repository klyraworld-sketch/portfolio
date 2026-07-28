import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import MorphTransition from './components/MorphTransition'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import CaseStudiesPage from './pages/CaseStudiesPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<MorphTransition><HomePage /></MorphTransition>} />
        <Route path="/about" element={<MorphTransition><AboutPage /></MorphTransition>} />
        <Route path="/services" element={<MorphTransition><ServicesPage /></MorphTransition>} />
        <Route path="/work" element={<MorphTransition><CaseStudiesPage /></MorphTransition>} />
        <Route path="/contact" element={<MorphTransition><ContactPage /></MorphTransition>} />
        <Route path="*" element={<MorphTransition><NotFoundPage /></MorphTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col relative bg-purple-dark text-white">
        <ScrollToTop />
        <Navbar />
        <div className="flex-1">
          <AnimatedRoutes />
        </div>
        <Footer />
      </div>
    </Router>
  )
}

export default App
