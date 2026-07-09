// hooks/useMobileSmoothScroll.ts
import { useCallback } from 'react';

export const useMobileSmoothScroll = () => {
  const scrollToSection = useCallback((elementId: string, setIsOpen?: (value: boolean) => void) => {
    const element = document.getElementById(elementId);
    
    if (element) {
      // Close menu if function provided
      if (setIsOpen) {
        setIsOpen(false);
      }
      
      // Small delay for mobile to ensure menu is closed
      setTimeout(() => {
        const navbar = document.querySelector('nav');
        const navbarHeight = navbar?.offsetHeight || 80;
        
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
        
        // Update URL hash
        history.pushState(null, "", `#${elementId}`);
      }, 150);
    }
  }, []);

  return scrollToSection;
};