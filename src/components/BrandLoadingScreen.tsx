import React, { useEffect, useRef, useState } from 'react';
import { preloadPrimaryHeroImages } from '../utils/heroPreload';

interface BrandLoadingScreenProps {
  mediaReady?: boolean;
  onStartReveal: () => void;
  onFinished: () => void;
}

export const BrandLoadingScreen: React.FC<BrandLoadingScreenProps> = ({
  mediaReady = true,
  onStartReveal,
  onFinished
}) => {
  const [fadingOut, setFadingOut] = useState(false);
  const [baseReady, setBaseReady] = useState(false);
  const startTimeRef = useRef<number>(
    typeof performance !== 'undefined' ? performance.now() : 0
  );
  const dismissedRef = useRef(false);

  // Wait for fonts + decoded primary hero images in parallel while crest displays
  useEffect(() => {
    let cancelled = false;

    const waitFonts =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    const waitHeroImages = preloadPrimaryHeroImages().catch(() => undefined);

    Promise.all([waitFonts, waitHeroImages]).then(() => {
      if (!cancelled) {
        setBaseReady(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Dismiss cleanly once both fonts/images AND WebGL hero textures are uploaded (or failsafe expires)
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cancelled = false;
    let fadeTimer = 0;
    let doneTimer = 0;

    const triggerDismiss = () => {
      if (cancelled || dismissedRef.current) return;
      dismissedRef.current = true;
      setFadingOut(true);
      onStartReveal();
      doneTimer = window.setTimeout(() => {
        if (!cancelled) onFinished();
      }, reduced ? 120 : 520);
    };

    const minDisplayMs = reduced ? 280 : 1250;
    const maxFailsafeMs = reduced ? 600 : 3400;

    if (baseReady && mediaReady) {
      const elapsed = performance.now() - startTimeRef.current;
      const remaining = Math.max(0, minDisplayMs - elapsed);
      fadeTimer = window.setTimeout(triggerDismiss, remaining);
    }

    // Hard failsafe so the loading screen never stalls even on offline/very slow networks
    const elapsedNow = performance.now() - startTimeRef.current;
    const failsafeRemaining = Math.max(80, maxFailsafeMs - elapsedNow);
    const failsafeTimer = window.setTimeout(triggerDismiss, failsafeRemaining);

    return () => {
      cancelled = true;
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
      window.clearTimeout(failsafeTimer);
    };
  }, [baseReady, mediaReady, onStartReveal, onFinished]);

  const handleManualDismiss = (e: React.MouseEvent | React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (fadingOut || dismissedRef.current) return;
    dismissedRef.current = true;
    setFadingOut(true);
    onStartReveal();
    window.setTimeout(onFinished, 480);
  };

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Golden Group Travels"
      onClick={handleManualDismiss}
      onPointerDown={(e) => e.stopPropagation()}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#041533] px-6 py-8 select-none cursor-pointer pointer-events-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        fadingOut ? 'opacity-0 scale-[1.03]' : 'opacity-100 scale-100'
      }`}
    >
      {/* Subtle radial navy & warm champagne gold ambient glow matching the official logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 46%, rgba(209, 168, 71, 0.22) 0%, rgba(11, 29, 58, 0.45) 38%, rgba(4, 21, 51, 0.98) 76%)'
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center gap-7 sm:gap-9 max-w-full">
        {/* Large 1:1 Square Golden Group Crest */}
        <div className="animate-splash-crest relative w-[min(64vw,260px)] sm:w-[min(44vw,320px)] md:w-[360px] aspect-square rounded-3xl border-2 border-[#d1a847]/75 bg-[#041533] shadow-[0_28px_80px_rgba(0,0,0,0.68)] overflow-hidden p-1.5 sm:p-2">
          <img
            src="/assets/aistudio/Golden_Group_Travel_Logo__1__824306ae.png"
            alt="Golden Group - Travel Services & Events"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain rounded-2xl"
          />
        </div>

        {/* Hairline Champagne Gold Loading Progress Indicator */}
        <div className="w-[min(56vw,240px)] sm:w-[270px] h-[3px] rounded-full bg-[#d1a847]/20 overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-[#c59b38] via-[#fceda2] to-[#d1a847] animate-splash-bar" />
        </div>
      </div>
    </div>
  );
};
