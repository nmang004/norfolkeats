import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ErrorBoundary from './components/common/ErrorBoundary';
import PageTransition from './components/common/PageTransition';
import Home from './pages/Home';
import Directory from './pages/Directory';
import Resources from './pages/Resources';
import Impact from './pages/Impact';
import About from './pages/About';
import Donate from './pages/Donate';
import Apply from './pages/Apply';
import Coalition from './pages/Coalition';
import NotFound from './pages/NotFound';
import { initializeAnalytics, trackPageView } from './utils/analytics';

// Initialize analytics on app load
initializeAnalytics();

// Component to track page views on route changes
function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    // Track page view on route change
    trackPageView(location.pathname, document.title);
  }, [location]);

  return null;
}

function AppRoutes() {
  return (
    <PageTransition>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/directory" element={<Directory />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/impact" element={<Impact />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/coalition" element={<Coalition />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PageTransition>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AnalyticsTracker />
        <Layout>
          <AppRoutes />
        </Layout>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
