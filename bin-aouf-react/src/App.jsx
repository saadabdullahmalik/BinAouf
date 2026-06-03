import { useState, useCallback } from 'react';
import { AppProvider } from './context/AppContext';

import Loader        from './components/Loader';
import Nav           from './components/Nav';
import MobileMenu    from './components/MobileMenu';
import WhatsAppFloat from './components/WhatsAppFloat';
import Toast         from './components/Toast';

import HomePage    from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import AboutPage   from './pages/AboutPage';
import ProcessPage from './pages/ProcessPage';
import ContactPage from './pages/ContactPage';

function AppInner() {
  const [page, setPage]       = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [prodTab, setProdTab] = useState('edible');

  const navTo = useCallback((target) => {
    setPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navToProducts = useCallback((tab) => {
    setProdTab(tab);
    setPage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <Loader />
      <Nav
        currentPage={page}
        onNav={navTo}
        onOpenMobile={() => setMobileOpen(true)}
      />
      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onNav={navTo}
      />
      <WhatsAppFloat />
      <Toast />

      <main className="page-enter" key={page}>
        {page === 'home'     && <HomePage     onNav={navTo} onNavProducts={navToProducts} />}
        {page === 'products' && <ProductsPage onNav={navTo} onNavProducts={navToProducts} initialTab={prodTab} />}
        {page === 'about'    && <AboutPage    onNav={navTo} onNavProducts={navToProducts} />}
        {page === 'process'  && <ProcessPage  onNav={navTo} onNavProducts={navToProducts} />}
        {page === 'contact'  && <ContactPage  onNav={navTo} onNavProducts={navToProducts} />}
      </main>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
