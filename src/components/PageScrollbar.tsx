import { useEffect, useRef } from 'react';

const HIDE_DELAY = 900;
const MIN_THUMB_HEIGHT = 36;

export function PageScrollbar() {
  const railRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const thumb = thumbRef.current;
    if (!rail || !thumb) return;

    let frame = 0;
    let hideTimer = 0;
    let visible = false;

    const isScrollable = () => {
      const doc = document.documentElement;
      const scrollHeight = Math.max(doc.scrollHeight, document.body.scrollHeight);
      return scrollHeight - window.innerHeight > 1;
    };

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const scrollHeight = Math.max(doc.scrollHeight, document.body.scrollHeight);
      const viewport = window.innerHeight;
      const maxScroll = scrollHeight - viewport;

      if (maxScroll <= 1) {
        rail.classList.remove('is-visible');
        visible = false;
        return;
      }

      const thumbHeight = Math.min(
        viewport,
        Math.max(MIN_THUMB_HEIGHT, (viewport / scrollHeight) * viewport),
      );
      const thumbTop =
        maxScroll > 0 ? (window.scrollY / maxScroll) * (viewport - thumbHeight) : 0;

      thumb.style.height = `${thumbHeight}px`;
      thumb.style.transform = `translate3d(0, ${thumbTop}px, 0)`;
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const reveal = () => {
      if (window.scrollY <= 0 && !visible) {
        scheduleUpdate();
        return;
      }
      if (!isScrollable()) return;

      scheduleUpdate();
      if (!visible) {
        visible = true;
        rail.classList.add('is-visible');
      }

      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        visible = false;
        rail.classList.remove('is-visible');
      }, HIDE_DELAY);
    };

    const handleScroll = () => reveal();
    const handleResize = () => {
      scheduleUpdate();
    };

    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    const observer = new ResizeObserver(() => {
      scheduleUpdate();
      if (!isScrollable()) {
        rail.classList.remove('is-visible');
        visible = false;
      }
    });
    observer.observe(document.body);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.clearTimeout(hideTimer);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={railRef} className="page-scrollbar" aria-hidden="true">
      <div ref={thumbRef} className="page-scrollbar__thumb" />
    </div>
  );
}
