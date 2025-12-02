import { useCallback } from 'react';
import ReactGA from 'react-ga4';

// Check if we're in production environment
const isProduction = import.meta.env.PROD;

/**
 * Custom hook for tracking analytics events
 * Provides methods for common tracking scenarios
 */
export function useAnalytics() {
  /**
   * Track a custom event
   */
  const trackEvent = useCallback((category, action, label = '', value = 0) => {
    if (!isProduction) {
      console.log('[Analytics Event]', { category, action, label, value });
      return;
    }

    ReactGA.event({
      category,
      action,
      label,
      value
    });
  }, []);

  /**
   * Track restaurant card click
   */
  const trackRestaurantClick = useCallback((restaurantName, cuisine, district) => {
    trackEvent('Restaurant', 'Click', `${restaurantName} - ${cuisine} - ${district}`);
  }, [trackEvent]);

  /**
   * Track filter usage
   */
  const trackFilterUsage = useCallback((filterType, filterValue) => {
    trackEvent('Directory', 'Filter', `${filterType}: ${filterValue}`);
  }, [trackEvent]);

  /**
   * Track search query
   */
  const trackSearch = useCallback((query) => {
    trackEvent('Directory', 'Search', query);
  }, [trackEvent]);

  /**
   * Track CTA button click
   */
  const trackCTAClick = useCallback((buttonName, location) => {
    trackEvent('CTA', 'Click', `${buttonName} - ${location}`);
  }, [trackEvent]);

  /**
   * Track external link click
   */
  const trackExternalLink = useCallback((url, context) => {
    trackEvent('External Link', 'Click', `${url} - ${context}`);
  }, [trackEvent]);

  /**
   * Track download attempt
   */
  const trackDownload = useCallback((fileName, fileType) => {
    trackEvent('Download', 'Click', `${fileName}.${fileType}`);
  }, [trackEvent]);

  /**
   * Track page section view (for scroll depth)
   */
  const trackSectionView = useCallback((sectionName, pageName) => {
    trackEvent('Engagement', 'Section View', `${pageName} - ${sectionName}`);
  }, [trackEvent]);

  /**
   * Track navigation click
   */
  const trackNavigation = useCallback((destination, source) => {
    trackEvent('Navigation', 'Click', `${source} -> ${destination}`);
  }, [trackEvent]);

  return {
    trackEvent,
    trackRestaurantClick,
    trackFilterUsage,
    trackSearch,
    trackCTAClick,
    trackExternalLink,
    trackDownload,
    trackSectionView,
    trackNavigation
  };
}

export default useAnalytics;
