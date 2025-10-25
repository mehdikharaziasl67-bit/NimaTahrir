"use client";

import { useState, useEffect } from "react";

export default function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = useState<"up" | "down" | null>(null);
  const [prevScrollY, setPrevScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show navbar when at the top of the page
      if (currentScrollY <= 0) {
        setScrollDirection(null);
        setPrevScrollY(currentScrollY);
        return;
      }
      
      // Only change scroll direction if there's a significant difference
      if (Math.abs(currentScrollY - prevScrollY) > 10) {
        setScrollDirection(currentScrollY > prevScrollY ? "down" : "up");
        setPrevScrollY(currentScrollY);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [prevScrollY]);

  return scrollDirection;
}
