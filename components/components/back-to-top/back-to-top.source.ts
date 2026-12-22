import Drupal from 'drupal';
import once from 'once';

Drupal.behaviors.backToTop = {
  attach(context, settings) {
    const threshold = settings?.gesso?.backToTopThreshold ?? 200;
    const smoothScroll = settings?.gesso?.backToTopSmoothScroll ?? true;
    const [backToTop]: Element[] = once(
      'back-to-top',
      '.c-back-to-top',
      context
    );

    if (!backToTop) {
      return;
    }

    if (!Number.isNaN(threshold) && threshold > 0) {
      backToTop.setAttribute('aria-hidden', 'true');
      backToTop.setAttribute('tabIndex', '-1');
      const scrollHandler = () => {
        if (
          window.scrollY >= threshold &&
          backToTop.getAttribute('aria-hidden') === 'true'
        ) {
          backToTop.setAttribute('aria-hidden', 'false');
          backToTop.removeAttribute('tabIndex');
        } else if (
          window.scrollY < threshold &&
          backToTop.getAttribute('aria-hidden') === 'false'
        ) {
          backToTop.setAttribute('aria-hidden', 'true');
          backToTop.setAttribute('tabIndex', '-1');
        }
      };
      let stillScrolling: number;
      window.addEventListener('scroll', () => {
        if (typeof stillScrolling !== 'undefined') {
          window.clearTimeout(stillScrolling);
        }
        stillScrolling = window.setTimeout(scrollHandler, 60);
      });
    } else {
      backToTop.setAttribute('aria-hidden', 'false');
      backToTop.removeAttribute('tabIndex');
    }

    if (smoothScroll) {
      backToTop.addEventListener('click', event => {
        const targetId = backToTop.getAttribute('href') as string;
        const target = document.querySelector(targetId);

        if (target instanceof HTMLElement) {
          event.preventDefault();
          target.setAttribute('tabIndex', '-1');
          // Jumps instead of animating for users who prefer reduced motion.
          const reduceMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
          ).matches;
          // Rect is viewport-relative; scrollTo needs a document position.
          // Fixed/sticky targets stay pinned in the viewport, so their rect
          // says nothing about where they live; go to the top of the page.
          const isPinned = ['fixed', 'sticky'].includes(
            window.getComputedStyle(target).position
          );
          const coords = target.getBoundingClientRect();
          window.scrollTo({
            top: isPinned ? 0 : coords.top + window.scrollY,
            behavior: reduceMotion ? 'auto' : 'smooth',
          });
          // preventScroll stops focus() from cancelling the smooth scroll.
          target.focus({ preventScroll: true });
        }
      });
    }
  },
};
