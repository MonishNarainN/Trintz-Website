import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// Global GSAP configuration
export function initializeGSAP() {
  // Set global animation defaults
  gsap.defaults({
    duration: 1,
    ease: 'power3.out'
  });

  // Configure ScrollTrigger
  ScrollTrigger.config({
    autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
    ignoreMobileResize: true
  });

  // Smooth scroll configuration
  ScrollTrigger.normalizeScroll(true);

  // Performance optimizations - only if elements exist
  const gsapElements = document.querySelectorAll('[data-gsap]');
  if (gsapElements.length > 0) {
    gsap.set(gsapElements, { 
      opacity: 0, 
      y: 50,
      willChange: 'transform'
    });
  }

  // Refresh ScrollTrigger on resize
  let resizeTimeout: NodeJS.Timeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);
  });
}

// Animation presets
export const animations = {
  fadeInUp: {
    from: { opacity: 0, y: 50 },
    to: { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
  },
  
  fadeInLeft: {
    from: { opacity: 0, x: -50 },
    to: { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }
  },
  
  fadeInRight: {
    from: { opacity: 0, x: 50 },
    to: { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }
  },
  
  scaleIn: {
    from: { opacity: 0, scale: 0.8 },
    to: { opacity: 1, scale: 1, duration: 1, ease: 'back.out(1.7)' }
  },
  
  staggerUp: {
    from: { opacity: 0, y: 30 },
    to: { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out' }
  }
};

// Scroll-triggered zoom effects
export function createZoomAnimation(element: Element) {
  return gsap.timeline({
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1,
    }
  }).to(element, {
    scale: 1.1,
    ease: 'none'
  });
}

// Parallax utility
export function createParallax(element: Element, speed: number = 0.5) {
  return gsap.to(element, {
    yPercent: -50 * speed,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });
}

// Text reveal animation
export function createTextReveal(element: Element) {
  const text = element.textContent;
  element.innerHTML = text?.split('').map(char => 
    `<span style="display: inline-block; opacity: 0; transform: translateY(20px);">${char === ' ' ? '&nbsp;' : char}</span>`
  ).join('') || '';

  return gsap.to(element.children, {
    opacity: 1,
    y: 0,
    duration: 0.05,
    stagger: 0.02,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: element,
      start: 'top 80%'
    }
  });
}

// Neural network pulse animation
export function createNeuralPulse(nodes: Element[]) {
  return gsap.timeline({ repeat: -1 }).to(nodes, {
    scale: 1.2,
    opacity: 1,
    duration: 0.5,
    stagger: 0.1,
    ease: 'power2.inOut',
    yoyo: true,
    repeat: 1
  });
}

// Magnetic hover effect
export function createMagneticHover(element: Element) {
  const handleMouseMove = (e: Event) => {
    const mouseEvent = e as MouseEvent;
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = (mouseEvent.clientX - centerX) * 0.1;
    const deltaY = (mouseEvent.clientY - centerY) * 0.1;
    
    gsap.to(element, {
      x: deltaX,
      y: deltaY,
      duration: 0.3,
      ease: 'power2.out'
    });
  };

  const handleMouseLeave = () => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.3,
      ease: 'power2.out'
    });
  };

  element.addEventListener('mousemove', handleMouseMove);
  element.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    element.removeEventListener('mousemove', handleMouseMove);
    element.removeEventListener('mouseleave', handleMouseLeave);
  };
}
