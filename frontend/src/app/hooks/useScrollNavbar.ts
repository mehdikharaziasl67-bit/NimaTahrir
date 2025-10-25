"use client";

import { useState, useEffect } from "react";

export default function useScrollNavbar() {
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Set isScrolled state for styling purposes
      setIsScrolled(currentScrollY > 10);
      
      // If user scrolled down and past 100px, hide navbar
      // If user scrolled up, show navbar
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowNavbar(false);
      }  else if (currentScrollY < lastScrollY) {
        setShowNavbar(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return { showNavbar, isScrolled };
}