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
        { y: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.5, stagger: 0.08 },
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

  // Section & item reveals that replay gracefully when scrolling back up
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
          end: 'bottom 12%',
          toggleActions: 'play reverse play reverse',
        },
      }
    );
  });

  // Journey path draws with scroll position
  const journeySection = document.getElementById('journey');
  const mainPath = document.getElementById('journey-path-main') as SVGPathElement | null;
  const branchPath = document.getElementById('journey-path-branch') as SVGPathElement | null;

  if (journeySection && mainPath && branchPath) {
    const setupPath = (path: SVGPathElement) => {
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len}`;
      return len;
    };
    setupPath(mainPath);
    setupPath(branchPath);

    gsap.to([mainPath, branchPath], {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: journeySection,
        start: 'top 70%',
        end: 'bottom 65%',
        scrub: 0.4,
      },
    });
  }

  // Subtle parallax on featured project headers
  document.querySelectorAll<HTMLElement>('.project-row-head').forEach((head) => {
    gsap.fromTo(
      head,
      { y: 12 },
      {
        y: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: head,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  });
}
