import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UseScrollTriggerOptions {
  trigger?: Element | null;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  onEnter?: () => void;
  onLeave?: () => void;
  onEnterBack?: () => void;
  onLeaveBack?: () => void;
}

export function useScrollTrigger({
  trigger,
  start = 'top bottom',
  end = 'bottom top',
  scrub = false,
  onEnter,
  onLeave,
  onEnterBack,
  onLeaveBack
}: UseScrollTriggerOptions) {
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    if (!trigger) return;

    scrollTriggerRef.current = ScrollTrigger.create({
      trigger,
      start,
      end,
      scrub,
      onEnter,
      onLeave,
      onEnterBack,
      onLeaveBack
    });

    return () => {
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.kill();
      }
    };
  }, [trigger, start, end, scrub, onEnter, onLeave, onEnterBack, onLeaveBack]);

  return scrollTriggerRef.current;
}
