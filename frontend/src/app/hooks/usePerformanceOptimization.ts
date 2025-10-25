import { useState, useEffect } from 'react';

// Extend Navigator interface to include connection property
declare global {
  interface Navigator {
    connection?: {
      effectiveType: string;
      downlink: number;
    };
  }
}

interface PerformanceMetrics {
  ttfb: number; // Time to First Byte
  fcp: number; // First Contentful Paint
  lcp: number; // Largest Contentful Paint
  fid: number; // First Input Delay
  cls: number; // Cumulative Layout Shift
}

export function usePerformanceOptimization() {
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null);
  const [isSlowConnection, setIsSlowConnection] = useState(false);

  useEffect(() => {
    // Check network connection
    if (navigator.connection) {
      const connection = navigator.connection;
      setIsSlowConnection(
        connection.effectiveType === 'slow-2g' || 
        connection.effectiveType === '2g' ||
        connection.downlink < 0.5
      );
    }

    // Collect performance metrics
    const collectMetrics = () => {
      if ('performance' in window) {
        const perfData = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        const paintData = performance.getEntriesByType('paint');
        
        const fcpEntry = paintData.find(entry => entry.name === 'first-contentful-paint');
        const lcpEntry = paintData.find(entry => entry.name === 'largest-contentful-paint');
        
        const newMetrics: PerformanceMetrics = {
          ttfb: perfData.responseStart - perfData.requestStart,
          fcp: fcpEntry ? fcpEntry.startTime : 0,
          lcp: lcpEntry ? lcpEntry.startTime : 0,
          fid: 0, // Requires user interaction
          cls: 0  // Requires observation
        };
        
        setMetrics(newMetrics);
      }
    };

    // Collect metrics when page loads
    if (document.readyState === 'complete') {
      collectMetrics();
    } else {
      window.addEventListener('load', collectMetrics);
    }

    return () => {
      window.removeEventListener('load', collectMetrics);
    };
  }, []);

  return {
    metrics,
    isSlowConnection,
    shouldOptimize: isSlowConnection || (metrics && metrics.lcp > 2500)
  };
}

// Hook for lazy loading images
export function useLazyLoading() {
  useEffect(() => {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target as HTMLImageElement;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.classList.remove('lazy');
            }
            observer.unobserve(img);
          }
        });
      });

      const lazyImages = document.querySelectorAll('img[data-src]');
      lazyImages.forEach(img => imageObserver.observe(img));

      return () => {
        lazyImages.forEach(img => imageObserver.unobserve(img));
      };
    }
  }, []);
}