'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const distance = matchMedia('(max-width: 720px)').matches ? 42 : 105;
      const directions = [[-distance, 0], [distance, 0], [0, -distance * .65], [0, distance * .65]];
      const groups = [
        ['.quote', '.quote-heading-copy, .quote-grid > .field, .whatsapp-button'],
        ['.services', 'h2, .service-card'],
        ['.journey', 'h2'],
        ['.fleet', '.fleet-intro > *, .fleet-card, .button'],
        ['.checklist', ':scope > div:first-child > *, .check-row'],
        ['.loading-section', 'h2, .loading-stage, .loading-steps article'],
        ['.move-guide', 'h2, .move-guide-intro, article, .button'],
        ['.location', ':scope > div:first-child > *, .map-panel'],
        ['.faq', 'h2, details'],
        ['.site-footer', '.footer-columns > div, .footer-legal'],
      ];
      groups.forEach(([group, children]) => {
        gsap.utils.toArray<HTMLElement>(group).forEach(section => {
          const items = [...section.querySelectorAll<HTMLElement>(children)];
          items.forEach((item, index) => {
            const [x, y] = directions[index % directions.length];
            gsap.from(item, {
              x, y, opacity: 0, duration: .9, delay: (index % 3) * .1, ease: 'power3.out',
              scrollTrigger: {trigger: item.parentElement === section ? section : item, start: 'top 88%', once: true},
              clearProps: 'transform,opacity',
            });
          });
        });
      });
      const loading = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '.loading-stage', start: 'top 70%', toggleActions: 'play none none reset' },
      });
      loading.set('.loading-tape', {opacity: 0})
        .to('.loading-flap', {scaleY: 0, transformOrigin: 'bottom', duration: .32, ease: 'power2.inOut'})
        .to('.loading-tape', {opacity: 1, duration: .22})
        .to('.loading-carton', {x: 132, duration: .7, ease: 'power1.in'})
        .to('.loading-carton', {x: 181, y: -48, duration: .45, ease: 'none'})
        .to('.loading-carton', {x: 220, duration: .28, ease: 'power1.out'})
        .to('.loading-carton', {opacity: 0, duration: .22}, '-=.12')
        .to('.loading-ramp', {rotation: 52, svgOrigin: '430 176', opacity: 0, duration: .35, ease: 'power2.inOut'})
        .to('.loading-truck', {x: 555, duration: 1.55, ease: 'power2.in'})
        .to('.loading-wheel', {rotation: 1325, transformOrigin: 'center', duration: 1.55, ease: 'power2.in'}, '<');
      const steps = gsap.timeline({scrollTrigger: {trigger: '.move-timeline', start: 'top 82%', end: 'bottom 55%', scrub: .35}});
      gsap.utils.toArray<HTMLElement>('.move-timeline li').forEach((step, index) => {
        steps.from(step.querySelector('.timeline-icon'), {scale: .75, opacity: .45}, index)
          .from(step.querySelectorAll('h3,p'), {y: 10, opacity: .55, stagger: .12}, index + .12)
          .from(step.querySelector('.timeline-track'), {scale: 0, transformOrigin: 'top left'}, index + .3);
      });
      const intro = gsap.timeline({defaults: {ease: 'power3.out', duration: .85}});
      intro.from('.title-line > span', {yPercent: 100, stagger: .11})
        .from('.hero-photo img', {scale: 1.08, clipPath: 'inset(0 0 0 13%)'}, 0)
        .from('.hero-copy p', {opacity: .25, y: 12}, .22)
        .from('.hero-route path', {strokeDashoffset: 400}, .4);

    });

    media.add('(min-width: 1000px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      let stopped = false;
      let locomotive: {destroy: () => void} | undefined;
      void import('locomotive-scroll').then(({default: LocomotiveScroll}) => {
        if (!stopped) locomotive = new LocomotiveScroll({scrollCallback: () => ScrollTrigger.update()});
      }).catch(() => undefined);

      gsap.to('.hero-photo img', {yPercent: 9, ease: 'none',
        scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});
      return () => {stopped = true; locomotive?.destroy();};
    });

    return () => media.revert();
  }, []);
  return null;
}
