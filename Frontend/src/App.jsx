import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Footer } from './components/Footer.jsx';
import { Header } from './components/Header.jsx';
import { LogoIntroOverlay } from './components/LogoIntroOverlay.jsx';
import {
  ConsultationModal,
  PrivacyPolicyModal,
  PropertyDetailModal,
} from './components/Modals.jsx';
import { WhatsAppIcon } from './components/WhatsAppIcon.jsx';
import { AGENCY_INFO, DEFAULT_FILTERS } from './data/realEstateData.js';
import { AboutContactPage } from './pages/AboutContactPage.jsx';
import { BuySellPage } from './pages/BuySellPage.jsx';
import { GalleryTestimonialsPage } from './pages/GalleryTestimonialsPage.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { PropertiesPage } from './pages/PropertiesPage.jsx';

// Admin pages
import { AdminLoginPage } from './pages/admin/AdminLoginPage.jsx';
import { AdminLayout } from './pages/admin/AdminLayout.jsx';
import { AdminDashboard } from './pages/admin/AdminDashboard.jsx';
import { AdminPropertiesPage } from './pages/admin/AdminPropertiesPage.jsx';
import { AdminTestimonialsPage } from './pages/admin/AdminTestimonialsPage.jsx';
import { AdminGalleryPage } from './pages/admin/AdminGalleryPage.jsx';

// Map URL paths to Header activePage prop names
const PATH_TO_PAGE = {
  '/': 'home',
  '/properties': 'properties',
  '/buy-sell': 'buy-sell',
  '/gallery': 'gallery',
  '/contact': 'contact',
};

// Public layout wrapper — Header + Footer + modals
function PublicLayout({
  activePage,
  onNavigate,
  onOpenConsultation,
  propertyFilters,
  setPropertyFilters,
  privacyOpen,
  setPrivacyOpen,
  selectedProperty,
  setSelectedProperty,
  viewingMode,
  setViewingMode,
  consultationOpen,
  setConsultationOpen,
  consultationIntent,
}) {
  const handleSearchFromHome = (partial) => {
    setPropertyFilters({ ...DEFAULT_FILTERS, ...partial });
    onNavigate('properties');
  };

  const handleViewProperty = (property, openViewing = false) => {
    setSelectedProperty(property);
    setViewingMode(openViewing);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activePage={activePage}
        onNavigate={onNavigate}
        onOpenConsultation={onOpenConsultation}
      />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onNavigate={onNavigate}
                onSearchProperties={handleSearchFromHome}
                onOpenConsultation={onOpenConsultation}
                onViewProperty={handleViewProperty}
              />
            }
          />
          <Route
            path="/properties"
            element={
              <PropertiesPage
                filters={propertyFilters}
                onUpdateFilters={setPropertyFilters}
                onNavigate={onNavigate}
                onViewProperty={handleViewProperty}
              />
            }
          />
          <Route
            path="/buy-sell"
            element={
              <BuySellPage
                onNavigate={onNavigate}
                onOpenConsultation={onOpenConsultation}
              />
            }
          />
          <Route
            path="/gallery"
            element={<GalleryTestimonialsPage onOpenConsultation={onOpenConsultation} />}
          />
          <Route path="/contact" element={<AboutContactPage />} />

          {/* Admin routes */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard"    element={<AdminDashboard />} />
            <Route path="properties"   element={<AdminPropertiesPage />} />
            <Route path="testimonials" element={<AdminTestimonialsPage />} />
            <Route path="gallery"      element={<AdminGalleryPage />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Hide footer on admin pages */}
      {!activePage?.startsWith('admin') && (
        <Footer onNavigate={onNavigate} onOpenPrivacy={() => setPrivacyOpen(true)} />
      )}

      {/* Floating WhatsApp */}
      <a
        href={AGENCY_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp with ${AGENCY_INFO.phoneDisplay}`}
        title="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 w-12 h-12 rounded-full bg-[#169C46] hover:bg-[#12843b] text-white shadow-lg shadow-[#06152B]/25 flex items-center justify-center transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#169C46]"
      >
        <WhatsAppIcon className="w-6 h-6" />
      </a>

      <ConsultationModal
        isOpen={consultationOpen}
        initialIntent={consultationIntent}
        onClose={() => setConsultationOpen(false)}
      />
      <PropertyDetailModal
        property={selectedProperty}
        initialViewingMode={viewingMode}
        onClose={() => setSelectedProperty(null)}
      />
      <PrivacyPolicyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}

export default function App() {
  const [showIntro, setShowIntro]           = useState(true);
  const [propertyFilters, setPropertyFilters] = useState(DEFAULT_FILTERS);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationIntent, setConsultationIntent] = useState('consultation');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [viewingMode, setViewingMode]       = useState(false);
  const [privacyOpen, setPrivacyOpen]       = useState(false);

  const navigate  = useNavigate();
  const location  = useLocation();

  // Scroll to top on route change
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [location.pathname]);

  // Intro timer
  useEffect(() => {
    if (!showIntro) return;
    const t = window.setTimeout(() => setShowIntro(false), 1450);
    return () => window.clearTimeout(t);
  }, [showIntro]);

  const handleNavigate = (page) => {
    const routeMap = {
      home: '/', properties: '/properties', 'buy-sell': '/buy-sell',
      gallery: '/gallery', contact: '/contact',
    };
    navigate(routeMap[page] || '/');
  };

  const handleOpenConsultation = (intent = 'consultation') => {
    setConsultationIntent(intent);
    setConsultationOpen(true);
  };

  const activePage = PATH_TO_PAGE[location.pathname] || 'home';
  const isAdminRoute = location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard"    element={<AdminDashboard />} />
          <Route path="properties"   element={<AdminPropertiesPage />} />
          <Route path="testimonials" element={<AdminTestimonialsPage />} />
          <Route path="gallery"      element={<AdminGalleryPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/admin/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <LogoIntroOverlay visible={showIntro} onDismiss={() => setShowIntro(false)} />

      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenConsultation={handleOpenConsultation}
      />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onNavigate={handleNavigate}
                onSearchProperties={(partial) => {
                  setPropertyFilters({ ...DEFAULT_FILTERS, ...partial });
                  navigate('/properties');
                }}
                onOpenConsultation={handleOpenConsultation}
                onViewProperty={(p, v) => { setSelectedProperty(p); setViewingMode(v || false); }}
              />
            }
          />
          <Route
            path="/properties"
            element={
              <PropertiesPage
                filters={propertyFilters}
                onUpdateFilters={setPropertyFilters}
                onNavigate={handleNavigate}
                onViewProperty={(p, v) => { setSelectedProperty(p); setViewingMode(v || false); }}
              />
            }
          />
          <Route
            path="/buy-sell"
            element={
              <BuySellPage
                onNavigate={handleNavigate}
                onOpenConsultation={handleOpenConsultation}
              />
            }
          />
          <Route
            path="/gallery"
            element={<GalleryTestimonialsPage onOpenConsultation={handleOpenConsultation} />}
          />
          <Route path="/contact" element={<AboutContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onNavigate={handleNavigate} onOpenPrivacy={() => setPrivacyOpen(true)} />

      {/* Floating WhatsApp */}
      <a
        href={AGENCY_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp with ${AGENCY_INFO.phoneDisplay}`}
        title="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-30 w-12 h-12 rounded-full bg-[#169C46] hover:bg-[#12843b] text-white shadow-lg shadow-[#06152B]/25 flex items-center justify-center transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#169C46]"
      >
        <WhatsAppIcon className="w-6 h-6" />
      </a>

      <ConsultationModal
        isOpen={consultationOpen}
        initialIntent={consultationIntent}
        onClose={() => setConsultationOpen(false)}
      />
      <PropertyDetailModal
        property={selectedProperty}
        initialViewingMode={viewingMode}
        onClose={() => setSelectedProperty(null)}
      />
      <PrivacyPolicyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}
