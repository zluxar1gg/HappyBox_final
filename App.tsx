
import React, { useState, Suspense, useEffect, useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation, useParams, useNavigationType } from 'react-router-dom';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Reviews } from './components/Reviews';
import { Calculator } from './components/Calculator';
import { DeliveryPath } from './components/DeliveryPath';
import { WhyUs } from './components/WhyUs';
import { Tracking } from './components/Tracking';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SeoBlock } from './components/SeoBlock';
import { Analytics } from './components/Analytics';
import { FloatingContact } from './components/FloatingContact';
import { QuickAccess } from './components/QuickAccess';
import { FAQ } from './components/FAQ';
import { UsaShippingPage } from './components/UsaShippingPage'; 
import { EuShippingPage } from './components/EuShippingPage';
import { UkShippingPage } from './components/UkShippingPage';
import { UaeShippingPage } from './components/UaeShippingPage';
import { RuShippingPage } from './components/RuShippingPage';
import { AmazonPage } from './components/AmazonPage';
import { ServicePage } from './components/ServicePage';
import { BlogCatalog } from './components/BlogCatalog';
import { BlogPost } from './components/BlogPost';
import { AllDestinationsPage } from './components/AllDestinationsPage';
import { GenericDestinationPage } from './components/GenericDestinationPage';
import { CaShippingPage } from './components/CaShippingPage';
import { ThailandShippingPage } from './components/ThailandShippingPage';
import { AustraliaShippingPage } from './components/AustraliaShippingPage';
import { ArgentinaShippingPage } from './components/ArgentinaShippingPage';
import { GeorgiaShippingPage } from './components/GeorgiaShippingPage';
import { SouthAfricaShippingPage } from './components/SouthAfricaShippingPage';
import { IndonesiaShippingPage } from './components/IndonesiaShippingPage';
import { IsraelShippingPage } from './components/IsraelShippingPage';
import { AmazonCanadaPage } from './components/AmazonCanadaPage';
import { P1688Page } from './components/P1688Page';
import { AlibabaPage } from './components/AlibabaPage';
import { PoizonPage } from './components/PoizonPage';
import { XianyuPage } from './components/XianyuPage';
import { PinduoduoPage } from './components/PinduoduoPage';
import { WeidianPage } from './components/WeidianPage';
import { TaobaoPage } from './components/TaobaoPage';
import { AboutPage } from './components/AboutPage';
import { DynamicSeo } from './components/DynamicSeo';
import { getBlogPostBySlug } from './utils/blogData';
import { Language, translations } from './utils/translations';
import type { PageType } from './utils/seo';
import { SchemaMarkup } from './components/SchemaMarkup';
import { Loader2, X, Hammer } from 'lucide-react';
import { useAuth } from './context/AuthContext';
import { AuthModal } from './components/AuthModal';
import { CustomerDashboardModal } from './components/CustomerDashboardModal';
import { CustomerDashboardPage } from './components/CustomerDashboardPage';
import { AdminDashboardPage } from './components/AdminDashboardPage';
import { NotFoundPage } from './components/NotFoundPage';
import { PortalProvider } from './context/PortalContext';

// Lazy load components
const Quiz = React.lazy(() => import('./components/Quiz').then(module => ({ default: module.Quiz })));

const AppContent: React.FC<{ language: Language, isBlogPost?: boolean, isNotFoundRoute?: boolean }> = ({ language, isBlogPost, isNotFoundRoute }) => {
  const { page, slug } = useParams<{ page?: string, slug?: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const navType = useNavigationType();

  const getCleanPath = (pathname: string) => {
    let cleanPath = pathname.replace(/^\/ru(\/|$)/, '/');
    if (cleanPath === '') cleanPath = '/';
    return cleanPath;
  };

  const { user, isAdmin } = useAuth();
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCustomerDashboardOpen, setIsCustomerDashboardOpen] = useState(false);
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState(false);

  const handleOpenPortal = () => {
    if (!user) {
      setIsAuthModalOpen(true);
    } else if (isAdmin) {
      navigate(language === 'ru' ? '/ru/admin' : '/admin');
    } else {
      navigate(language === 'ru' ? '/ru/dashboard' : '/dashboard');
    }
  };

  const validPages: PageType[] = ['usa', 'eu', 'uk', 'uae', 'russia', 'taobao', '1688', 'alibaba', 'inspection', 'warehousing', 'amazon', 'amazon-canada', 'poizon', 'tmall', 'pinduoduo', 'xianyu', 'weidian', 'blog', 'destinations', 'canada', 'thailand', 'indonesia', 'argentina', 'south-africa', 'georgia', 'israel', 'australia', 'about', 'dashboard', 'admin'];

  // Determine current page from URL params
  let currentPage: PageType = 'home';
  if (isNotFoundRoute) {
    currentPage = '404';
  } else if (isBlogPost) {
    const post = slug ? getBlogPostBySlug(slug, language) : null;
    currentPage = post ? 'blogPost' : '404';
  } else if (page) {
    currentPage = validPages.includes(page as PageType) ? (page as PageType) : '404';
  }

  // Custom setter to update URL
  const setLanguage = (lang: Language) => {
    const prefix = lang === 'ru' ? '/ru' : '';
    let path = '';
    if (currentPage === '404') {
      const cleanPath = getCleanPath(location.pathname);
      path = cleanPath === '/' ? '' : cleanPath;
    } else if (currentPage === 'blogPost' && slug) {
      path = `/blog/${slug}`;
    } else if (currentPage !== 'home') {
      path = `/${currentPage}`;
    }
    let newPath = `${prefix}${path}`;
    if (newPath === '') newPath = '/';
    
    const finalUrl = location.hash ? `${newPath}${location.hash}` : newPath;
    navigate(finalUrl, { replace: true, state: { ...location.state, retainScroll: true, previousScrollY: window.scrollY } });
  };

  const handleBack = (fallbackPage: string, fallbackSectionId?: string) => {
    if (location.key !== 'default') {
      navigate(-1);
    } else {
      handleNavigate(fallbackPage, fallbackSectionId, { isBack: true });
    }
  };

  const handleNavigate = (targetPage: string, sectionId?: string, stateObj?: any) => {
    if (/^https?:\/\//i.test(targetPage)) {
      window.open(targetPage, '_blank', 'noopener,noreferrer');
      return;
    }
    let finalTarget = targetPage.trim();
    let finalSection = sectionId;
    if (finalTarget.includes('#')) {
      const parts = finalTarget.split('#');
      finalTarget = parts[0];
      finalSection = finalSection || parts[1];
    }
    finalTarget = finalTarget.replace(/^\/+/, '').replace(/^ru\//, '');
    if (finalTarget === '' || finalTarget === 'ru') {
      finalTarget = 'home';
    }
    const prefix = language === 'ru' ? '/ru' : '';
    const path = finalTarget === 'home' ? '' : `/${finalTarget}`;
    const hash = finalSection ? `#${finalSection}` : '';
    let newPath = `${prefix}${path}`;
    if (newPath === '') newPath = '/';
    navigate(`${newPath}${hash}`, { state: { ...stateObj, from: currentPage } });
  };

  // --- SCROLL RESTORATION FIX ---
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Track and save scroll positions
  useEffect(() => {
    const handleScroll = () => {
      sessionStorage.setItem(`scroll-${getCleanPath(location.pathname)}`, window.scrollY.toString());
    };
    
    let timeout: ReturnType<typeof setTimeout>;
    const throttledScroll = () => {
       if (timeout) clearTimeout(timeout);
       timeout = setTimeout(handleScroll, 100);
    };

    window.addEventListener('scroll', throttledScroll);
    return () => {
        window.removeEventListener('scroll', throttledScroll);
        if (timeout) clearTimeout(timeout);
    };
  }, [location.pathname]);

  // --- LANGUAGE ATTR SYNC ---
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Scroll Handling Effect
  useLayoutEffect(() => {
    // Check if we requested to retain scroll position (e.g., during language switch)
    if (location.state && (location.state as any).retainScroll) {
       // Timeout ensures DOM is fully rendered before scrolling
       setTimeout(() => {
           window.scrollTo(0, (location.state as any).previousScrollY);
       }, 10);
       return;
    }

    // If navigation is a POP (e.g. Back/Forward) or simulated back, restore saved scroll
    if (navType === 'POP' || (location.state && (location.state as any).isBack)) {
       const savedScroll = sessionStorage.getItem(`scroll-${getCleanPath(location.pathname)}`);
       if (savedScroll) {
          // Timeout ensures DOM is fully rendered before scrolling
          setTimeout(() => {
             window.scrollTo(0, parseInt(savedScroll, 10));
          }, 10);
          return;
       }
       if (!location.hash) {
          return;
       }
    }

    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'auto' });
        }
      }, 50);
    } else {
      window.scrollTo(0, 0);
    }
  }, [currentPage, location.hash, navType, location.pathname, location.state]);

  // Handle body scroll locking
  useEffect(() => {
    if (isQuizOpen || isAuthModalOpen || isCustomerDashboardOpen || isAdminDashboardOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isQuizOpen, isAuthModalOpen, isCustomerDashboardOpen, isAdminDashboardOpen]);

  const renderContent = () => {
      if (currentPage === 'blog') return (
        <div className="min-h-screen bg-cream font-sans text-brand-dark overflow-x-hidden pt-20">
          <Header language={language} setLanguage={setLanguage} onLoginClick={handleOpenPortal} isDashboard={false} onNavigate={handleNavigate} onBack={() => handleBack('home')} />
          <BlogCatalog language={language} onNavigate={handleNavigate} />
          <Footer language={language} />
          <FloatingContact />
        </div>
      );
      if (currentPage === 'blogPost') return (
        <div className="min-h-screen bg-cream font-sans text-brand-dark overflow-x-hidden pt-20">
          <Header language={language} setLanguage={setLanguage} onLoginClick={handleOpenPortal} isDashboard={false} onNavigate={handleNavigate} onBack={() => handleBack('blog')} />
          <BlogPost language={language} onNavigate={handleNavigate} />
          <Footer language={language} />
          <FloatingContact />
        </div>
      );

      if (currentPage === 'about') return (
        <AboutPage
          language={language}
          setLanguage={setLanguage}
          onNavigate={handleNavigate}
          onBack={() => handleBack('home')}
        />
      );

      // Dashboard page
      if (currentPage === 'dashboard') {
        return (
          <CustomerDashboardPage 
            language={language} 
            setLanguage={setLanguage} 
            onNavigate={handleNavigate} 
            onBack={() => handleBack('home')} 
          />
        );
      }

      // Admin Dashboard page
      if (currentPage === 'admin') {
        return (
          <AdminDashboardPage 
            language={language} 
            setLanguage={setLanguage} 
            onNavigate={handleNavigate} 
            onBack={() => handleBack('home')} 
          />
        );
      }

      // Country pages return dynamically to where they came from
      if (currentPage === 'usa') return <UsaShippingPage language={language} setLanguage={setLanguage} onNavigate={handleNavigate} onBack={() => handleBack((location.state as any)?.from || 'home', (location.state as any)?.from !== 'destinations' ? 'services' : undefined)} />;
      if (currentPage === 'eu') return <EuShippingPage language={language} setLanguage={setLanguage} onNavigate={handleNavigate} onBack={() => handleBack((location.state as any)?.from || 'home', (location.state as any)?.from !== 'destinations' ? 'services' : undefined)} />;
      if (currentPage === 'uk') return <UkShippingPage language={language} setLanguage={setLanguage} onNavigate={handleNavigate} onBack={() => handleBack((location.state as any)?.from || 'destinations')} />;
      if (currentPage === 'uae') return <UaeShippingPage language={language} setLanguage={setLanguage} onNavigate={handleNavigate} onBack={() => handleBack((location.state as any)?.from || 'home', (location.state as any)?.from !== 'destinations' ? 'services' : undefined)} />;
      if (currentPage === 'russia') return <RuShippingPage language={language} setLanguage={setLanguage} onNavigate={handleNavigate} onBack={() => handleBack((location.state as any)?.from || 'home', (location.state as any)?.from !== 'destinations' ? 'services' : undefined)} />;
      if (currentPage === 'amazon') return <AmazonPage language={language} setLanguage={setLanguage} onNavigate={handleNavigate} onBack={() => handleBack((location.state as any)?.from || 'home', (location.state as any)?.from !== 'destinations' ? 'services' : undefined)} />;
      if (currentPage === 'canada') return <CaShippingPage language={language} setLanguage={setLanguage} onNavigate={handleNavigate} onBack={() => handleBack((location.state as any)?.from || 'destinations')} />;
      if (currentPage === 'thailand') return <ThailandShippingPage language={language} setLanguage={setLanguage} onNavigate={handleNavigate} onBack={() => handleBack((location.state as any)?.from || 'destinations')} />;
      if (currentPage === 'australia') return <AustraliaShippingPage language={language} setLanguage={setLanguage} onNavigate={handleNavigate} onBack={() => handleBack((location.state as any)?.from || 'destinations')} />;
      if (currentPage === 'argentina') return <ArgentinaShippingPage language={language} setLanguage={setLanguage} onNavigate={handleNavigate} onBack={() => handleBack((location.state as any)?.from || 'destinations')} />;
      if (currentPage === 'georgia') return <GeorgiaShippingPage language={language} setLanguage={setLanguage} onNavigate={handleNavigate} onBack={() => handleBack((location.state as any)?.from || 'destinations')} />;
      if (currentPage === 'indonesia') return <IndonesiaShippingPage language={language} setLanguage={setLanguage} onNavigate={handleNavigate} onBack={() => handleBack((location.state as any)?.from || 'destinations')} />;
      if (currentPage === 'south-africa') return <SouthAfricaShippingPage language={language} setLanguage={setLanguage} onNavigate={handleNavigate} onBack={() => handleBack((location.state as any)?.from || 'destinations')} />;
      if (currentPage === 'israel') return <IsraelShippingPage language={language} setLanguage={setLanguage} onNavigate={handleNavigate} onBack={() => handleBack((location.state as any)?.from || 'destinations')} />;
      if (currentPage === 'amazon-canada') return <AmazonCanadaPage language={language} setLanguage={setLanguage} onNavigate={handleNavigate} onBack={() => handleBack((location.state as any)?.from || 'home', (location.state as any)?.from !== 'destinations' ? 'services' : undefined)} />;
      
      if (currentPage === 'destinations') return <AllDestinationsPage language={language} setLanguage={setLanguage} onBack={() => handleBack('home', 'services')} onNavigate={handleNavigate} />;

      const genericDestinations: PageType[] = [];
      if (genericDestinations.includes(currentPage)) {
          return <GenericDestinationPage language={language} setLanguage={setLanguage} countryId={currentPage} onBack={() => handleBack('destinations')} onNavigate={handleNavigate} />;
      }

      const getGoBackFallback = () => {
        const from = (location.state as any)?.from;
        if (from && from !== 'home') return { page: from, section: undefined };
        return { page: 'home', section: 'services' };
      };

      // Service pages return to "services" section
      if (currentPage === '1688') {
          const fallback = getGoBackFallback();
          return <P1688Page language={language} setLanguage={setLanguage} onBack={() => handleBack(fallback.page, fallback.section)} onNavigate={handleNavigate} />;
      }
      if (currentPage === 'weidian') {
          const fallback = getGoBackFallback();
          return <WeidianPage language={language} setLanguage={setLanguage} onBack={() => handleBack(fallback.page, fallback.section)} onNavigate={handleNavigate} />;
      }
      
      if (currentPage === 'pinduoduo') {
          const fallback = getGoBackFallback();
          return <PinduoduoPage language={language} setLanguage={setLanguage} onBack={() => handleBack(fallback.page, fallback.section)} onNavigate={handleNavigate} />;
      }

      if (currentPage === 'taobao') {
          const fallback = getGoBackFallback();
          return <TaobaoPage language={language} setLanguage={setLanguage} onBack={() => handleBack(fallback.page, fallback.section)} onNavigate={handleNavigate} />;
      }
      
      if (currentPage === 'alibaba') {
          const fallback = getGoBackFallback();
          return <AlibabaPage language={language} setLanguage={setLanguage} onBack={() => handleBack(fallback.page, fallback.section)} onNavigate={handleNavigate} />;
      }
      
      if (currentPage === 'poizon') {
          const fallback = getGoBackFallback();
          return <PoizonPage language={language} setLanguage={setLanguage} onBack={() => handleBack(fallback.page, fallback.section)} onNavigate={handleNavigate} />;
      }
      
      if (currentPage === 'xianyu') {
          const fallback = getGoBackFallback();
          return <XianyuPage language={language} setLanguage={setLanguage} onBack={() => handleBack(fallback.page, fallback.section)} onNavigate={handleNavigate} />;
      }
      
      if (currentPage === 'inspection' || currentPage === 'warehousing' || currentPage === 'tmall') {
          const fallback = getGoBackFallback();
          return <ServicePage language={language} setLanguage={setLanguage} serviceId={currentPage} onBack={() => handleBack(fallback.page, fallback.section)} onNavigate={handleNavigate} />;
      }

      if (currentPage === '404') {
          return (
            <NotFoundPage
              language={language}
              setLanguage={setLanguage}
              onNavigateHome={() => navigate(language === 'ru' ? '/ru' : '/')}
              onNavigate={handleNavigate}
            />
          );
      }

      // Default Home
      return (
        <div className="min-h-screen bg-cream font-sans text-brand-dark overflow-x-hidden pt-20">
          <Header 
            language={language} 
            setLanguage={setLanguage} 
            onLoginClick={handleOpenPortal}
            isDashboard={false}
            onNavigate={handleNavigate}
          />
          
          <main>
            <Hero language={language} />
            <QuickAccess language={language} onNavigate={handleNavigate} />

            <div id="about" className="scroll-mt-28">
              <About language={language} />
            </div>
            
            <WhyUs language={language} />
            <DeliveryPath language={language} />

            <div id="reviews" className="scroll-mt-28">
              <Reviews language={language} />
            </div>
            <div id="calc" className="scroll-mt-28">
              <Calculator language={language} onOpenQuiz={() => setIsQuizOpen(true)} />
            </div>
            
            <Suspense fallback={
              isQuizOpen ? (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm">
                  <div className="bg-white p-4 rounded-full shadow-lg">
                    <Loader2 className="animate-spin text-brand-blue" size={32} />
                  </div>
                </div>
              ) : null
            }>
              {isQuizOpen && (
                <Quiz 
                  language={language} 
                  isOpen={isQuizOpen} 
                  onClose={() => setIsQuizOpen(false)} 
                />
              )}
            </Suspense>

            <div id="tracking" className="scroll-mt-28">
              <Tracking language={language} />
            </div>
            
            <div className="scroll-mt-28">
              <Contact language={language} currentPage={currentPage} />
            </div>

            <FAQ language={language} />
            
            <SeoBlock language={language} onNavigate={handleNavigate} />
            
            <Footer language={language} />
            <FloatingContact />
          </main>
        </div>
      );
  };

  return (
      <PortalProvider openPortal={handleOpenPortal}>
        <DynamicSeo language={language} currentPage={currentPage} slug={slug} />
        <SchemaMarkup currentPage={currentPage} language={language} />
        <Analytics />
        {renderContent()}

        {/* Authentication Modal */}
        <AuthModal 
          isOpen={isAuthModalOpen} 
          onClose={() => setIsAuthModalOpen(false)} 
          language={language}
          onSuccess={() => {
            if (isAdmin) {
              navigate(language === 'ru' ? '/ru/admin' : '/admin');
            } else {
              navigate(language === 'ru' ? '/ru/dashboard' : '/dashboard');
            }
          }}
        />

        {/* Client Portal Modal */}
        <CustomerDashboardModal 
          isOpen={isCustomerDashboardOpen} 
          onClose={() => setIsCustomerDashboardOpen(false)} 
          language={language}
        />
      </PortalProvider>
  );
};

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<AppContent language="en" />} />
      <Route path="/ru" element={<AppContent language="ru" />} />
      <Route path="/blog/:slug" element={<AppContent language="en" isBlogPost />} />
      <Route path="/ru/blog/:slug" element={<AppContent language="ru" isBlogPost />} />
      <Route path="/ru/:page" element={<AppContent language="ru" />} />
      <Route path="/:page" element={<AppContent language="en" />} />
      <Route path="/ru/*" element={<AppContent language="ru" isNotFoundRoute />} />
      <Route path="*" element={<AppContent language="en" isNotFoundRoute />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default App;
