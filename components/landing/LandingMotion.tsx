'use client';

import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/* Motion for the landing page. Everything is visible without it. */
export default function LandingMotion() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = document.documentElement;
    const ease = 'expo.out';

    const ctx = gsap.context(() => {
      /* The how-it-works phone follows the step being read, at any motion setting. */
      const steps = gsap.utils.toArray<HTMLElement>('.step');
      const stageImgs = gsap.utils.toArray<HTMLElement>('.stage-img');
      steps.forEach((step) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle(self) {
            if (!self.isActive) return;
            steps.forEach((s) => s.classList.toggle('is-on', s === step));
            stageImgs.forEach((img) => img.classList.toggle('is-on', img.dataset.screen === step.dataset.screen));
          },
        });
      });

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        /* Hero: the three lines of the mark draw out from the phone, as a voice becoming text. */
        gsap.timeline({ defaults: { ease } })
          .fromTo('[data-h]', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, stagger: 0.08 })
          .fromTo('[data-h-phone]', { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 1.2 }, 0.1)
          .fromTo('.line', { opacity: 1, scaleX: 0 }, { scaleX: 1, duration: 1.3, stagger: 0.12 }, 0.35)
          .fromTo('.line-dot', { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }, 1.05);

        // Hidden until its turn, because removing the js class below would otherwise reveal it.
        gsap.set('[data-r]', { opacity: 0 });
        root.classList.remove('js');

        ScrollTrigger.batch('[data-r]', {
          start: 'top 88%',
          once: true,
          onEnter(els) {
            gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, ease, stagger: 0.08, overwrite: true });
          },
        });

        /* Languages arrive one after another, so the range of scripts registers. */
        gsap.from('.lang-wall li', {
          opacity: 0, y: 14, duration: 0.7, ease, stagger: 0.035,
          scrollTrigger: { trigger: '.lang-wall', start: 'top 85%', once: true },
        });

        /* Model bars grow to their true relative size. */
        gsap.from('.bar', {
          scaleX: 0, duration: 1.1, ease, stagger: 0.1,
          scrollTrigger: { trigger: '#sizes', start: 'top 82%', once: true },
        });
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('[data-r]', { opacity: 1 });
        root.classList.remove('js');
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
