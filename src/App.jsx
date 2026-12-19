import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ModalProvider } from './context/ModalContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import BookDemoModal from './components/BookDemoModal';
import Home from './pages/Home';
import Solutions from './pages/Solutions';
import WhyUs from './pages/WhyUs';
import Onboarding from './pages/Onboarding';
import Reviews from './pages/Reviews';
import ErpPanelPage from './pages/ErpPanelPage';
import PolicyPage from './pages/PolicyPage';

export default function App() {
  return (
    <ModalProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/solutions" element={<Solutions />} />
              <Route path="/school-erp" element={<ErpPanelPage panelKey="school" />} />
              <Route path="/college-erp" element={<ErpPanelPage panelKey="college" />} />
              <Route path="/university-erp" element={<ErpPanelPage panelKey="university" />} />
              <Route path="/why-us" element={<WhyUs />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/terms-and-conditions" element={<PolicyPage policyKey="/terms-and-conditions" />} />
              <Route path="/privacy-policy" element={<PolicyPage policyKey="/privacy-policy" />} />
              <Route path="/refund-policy" element={<PolicyPage policyKey="/refund-policy" />} />
              <Route path="/cancellation-policy" element={<PolicyPage policyKey="/cancellation-policy" />} />
            </Routes>
          </main>
          <Footer />
        </div>
        <BookDemoModal />
      </BrowserRouter>
    </ModalProvider>
  );
}
