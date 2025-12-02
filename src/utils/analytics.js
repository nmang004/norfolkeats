import ReactGA from 'react-ga4';

// Google Analytics 4 Measurement ID
// Replace with your actual GA4 Measurement ID when ready
const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX';

/**
 * Initialize Google Analytics 4
 * Should be called once at app startup
 */
export function initializeAnalytics() {
  // Only initialize in production or if explicitly enabled
  const isProduction = import.meta.env.PROD;
  const forceEnable = import.meta.env.VITE_ENABLE_ANALYTICS === 'true';

  if (!isProduction && !forceEnable) {
    console.log('[Analytics] Disabled in development mode');
    return;
  }

  if (GA_MEASUREMENT_ID === 'G-XXXXXXXXXX') {
    console.warn('[Analytics] No GA Measurement ID configured');
    return;
  }

  ReactGA.initialize(GA_MEASUREMENT_ID, {
    gaOptions: {
      anonymizeIp: true, // Privacy-friendly
    }
  });

  console.log('[Analytics] Initialized');
}

/**
 * Track page view
 * @param {string} path - The page path
 * @param {string} title - The page title
 */
export function trackPageView(path, title) {
  const isProduction = import.meta.env.PROD;

  if (!isProduction) {
    console.log('[Analytics] Page View:', { path, title });
    return;
  }

  ReactGA.send({
    hitType: 'pageview',
    page: path,
    title: title
  });
}

/**
 * Set user properties for analytics
 * @param {Object} properties - User properties to set
 */
export function setUserProperties(properties) {
  const isProduction = import.meta.env.PROD;

  if (!isProduction) {
    console.log('[Analytics] Set User Properties:', properties);
    return;
  }

  ReactGA.set(properties);
}

export default {
  initializeAnalytics,
  trackPageView,
  setUserProperties
};
