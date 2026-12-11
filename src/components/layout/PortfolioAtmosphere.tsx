import { useEffect, useRef } from 'react';
import '../../styles/atmosphere.css';

function PortfolioAtmosphere() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;

    if (!glow) {
      return;
    }

    const pointerQuery = window.matchMedia(
      '(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)',
    );

    let frameId = 0;
    let pointerX = 0;
    let pointerY = 0;

    function hideGlow() {
      window.cancelAnimationFrame(frameId);
      frameId = 0;
      glow?.removeAttribute('data-visible');
    }

    function paintGlow() {
      frameId = 0;

      if (glow) {
        glow.style.transform =
          `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
        glow.dataset.visible = 'true';
      }
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType !== 'mouse') {
        hideGlow();
        return;
      }

      pointerX = event.clientX;
      pointerY = event.clientY;

      if (!frameId) {
        frameId = window.requestAnimationFrame(paintGlow);
      }
    }

    function handlePointerOut(event: PointerEvent) {
      if (event.relatedTarget === null) {
        hideGlow();
      }
    }

    function syncPointerTracking() {
      hideGlow();
      window.removeEventListener('pointermove', handlePointerMove);

      if (pointerQuery.matches) {
        window.addEventListener('pointermove', handlePointerMove, {
          passive: true,
        });
      }
    }

    syncPointerTracking();

    pointerQuery.addEventListener('change', syncPointerTracking);
    window.addEventListener('pointerout', handlePointerOut);
    window.addEventListener('blur', hideGlow);
    document.addEventListener('visibilitychange', hideGlow);

    return () => {
      hideGlow();
      pointerQuery.removeEventListener('change', syncPointerTracking);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerout', handlePointerOut);
      window.removeEventListener('blur', hideGlow);
      document.removeEventListener('visibilitychange', hideGlow);
    };
  }, []);

  return (
    <div className="portfolio-atmosphere" aria-hidden="true">
      <div className="portfolio-atmosphere__corners" />
      <div ref={glowRef} className="portfolio-atmosphere__cursor" />
    </div>
  );
}

export default PortfolioAtmosphere;