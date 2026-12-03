import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useLayoutEffect } from 'react';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import CareersPage from './pages/CareersPage';
import IndustryPage from './pages/IndustryPage';
import FAQPage from './pages/FAQPage';
import MarketplacePage from './pages/MarketplacePage';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const isMarketplace = pathname === '/marketplace';

  return (
    <div className={isMarketplace ? 'marketplace-app' : 'app-container'}>
      {!isMarketplace && <TopBar />}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/industry" element={<IndustryPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/marketplace" element={<MarketplacePage />} />
      </Routes>
      {!isMarketplace && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppShell />
    </Router>
  );
}

export default App;

