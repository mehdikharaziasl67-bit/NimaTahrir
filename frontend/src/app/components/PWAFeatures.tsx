'use client';

import { useEffect } from 'react';

export default function PWAFeatures() {
  useEffect(() => {
    // Register service worker
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
          .then(function(registration) {
            console.log('Service Worker registered: ', registration);
          })
          .catch(function(registrationError) {
            console.log('Service Worker registration failed: ', registrationError);
          });
      });
    }

    // Add to home screen prompt
    let deferredPrompt: any;
    
    window.addEventListener('beforeinstallprompt', (e) => {
      // Prevent Chrome 67 and earlier from automatically showing the prompt
      e.preventDefault();
      // Stash the event so it can be triggered later
      deferredPrompt = e;
      
      // Show install button or banner
      const installBanner = document.getElementById('install-banner');
      if (installBanner) {
        installBanner.style.display = 'block';
        
        const installButton = document.getElementById('install-button');
        if (installButton) {
          installButton.addEventListener('click', () => {
            // Hide the banner
            if (installBanner) {
              installBanner.style.display = 'none';
            }
            // Show the prompt
            deferredPrompt.prompt();
            // Wait for the user to respond to the prompt
            deferredPrompt.userChoice.then((choiceResult: any) => {
              if (choiceResult.outcome === 'accepted') {
                console.log('User accepted the A2HS prompt');
              } else {
                console.log('User dismissed the A2HS prompt');
              }
              deferredPrompt = null;
            });
          });
        }
      }
    });
  }, []);

  return (
    <div id="install-banner" style={{ display: 'none' }} className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
      <div className="flex items-center">
        <div className="bg-indigo-100 p-2 rounded-lg mr-3">
          <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        </div>
        <div>
          <h3 className="font-bold text-gray-900">نصب نیما تحریر</h3>
          <p className="text-sm text-gray-600">برنامه را روی دستگاه خود نصب کنید</p>
        </div>
        <button id="install-button" className="mr-3 bg-indigo-600 text-white px-3 py-1 rounded-lg text-sm hover:bg-indigo-700 transition-colors">
          نصب
        </button>
      </div>
    </div>
  );
}