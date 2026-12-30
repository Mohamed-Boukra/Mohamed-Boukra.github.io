import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initScrollMotion(): void {
  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  let skipHero = false;
  try {
    skipHero = sessionStorage.getItem('skipHeroIntro') === '1';
  } catch {
    // ignore
  }

  // Hero entrance: line-by-line title, Arabic name, intro, actions
  const heroLines = document.querySelectorAll('[data-hero-title] .line');
  const heroAr = document.querySelector('[data-hero-ar]');
  const heroIntro = document.querySelector('[data-hero-intro]');
  const heroActions = document.querySelector('[data-hero-actions]');

  if (!skipHero) {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if (heroLines.length > 0) {
      tl.fromTo(
        heroLines,
        { y: 18, clipPath: 'inset(0 0 100% 0)' },
        { y: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.5, stagger: 0.08, clearProps: 'clipPath,transform' },
        0.05
      );
    }
    if (heroAr) {
      tl.from(heroAr, { y: 12, opacity: 0, duration: 0.4 }, 0.2);
    }
    if (heroIntro) {
      tl.from(heroIntro, { y: 12, opacity: 0, duration: 0.4 }, 0.28);
    }
    if (heroActions) {
      tl.from(heroActions, { y: 10, opacity: 0, duration: 0.35, clearProps: 'transform' }, 0.35);
    }
  }

  // Reveal once: content never disappears again after it has been read
  const reveals = document.querySelectorAll<HTMLElement>('[data-reveal]');
  reveals.forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      }
    );
  });

  // The timeline draws itself from left to right, once
  const score = document.getElementById('score');
  if (score) {
    const marks = Array.from(score.querySelectorAll<HTMLElement>('.score-item .score-mark')).sort(
      (a, b) => parseFloat(a.parentElement!.style.getPropertyValue('--at')) - parseFloat(b.parentElement!.style.getPropertyValue('--at'))
    );
    gsap.from(marks, {
      scaleX: 0,
      duration: 0.6,
      ease: 'power2.out',
      stagger: 0.03,
      clearProps: 'transform',
      scrollTrigger: { trigger: score, start: 'top 75%', once: true },
    });
  }
}
