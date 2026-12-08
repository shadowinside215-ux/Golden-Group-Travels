import { WORLD_CITY_SLIDES } from '../assets/destinations';

export const PRIMARY_HERO_SLIDE_INDICES = [0, 2, 4] as const;
export const SECONDARY_HERO_SLIDE_INDICES = [1, 3, 5] as const;

const imageCache = new Map<string, Promise<HTMLImageElement>>();
const loadedImages = new Map<string, HTMLImageElement>();

/**
 * Loads and decodes an image once and caches both the in-flight promise and
 * the decoded HTMLImageElement so Three.js textures and DOM <img> tags reuse
 * the exact same browser resource with zero duplicate fetches.
 */
export function loadDecodedImage(
  src: string,
  priority: 'high' | 'low' | 'auto' = 'auto'
): Promise<HTMLImageElement> {
  const cachedReady = loadedImages.get(src);
  if (cachedReady && cachedReady.complete && cachedReady.naturalWidth > 0) {
    return Promise.resolve(cachedReady);
  }

  const existingPromise = imageCache.get(src);
  if (existingPromise) {
    return existingPromise;
  }

  const promise = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    if ('fetchPriority' in img) {
      (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = priority;
    }

    const finalize = () => {
      if (typeof img.decode === 'function') {
        img
          .decode()
          .catch(() => undefined)
          .finally(() => {
            loadedImages.set(src, img);
            resolve(img);
          });
      } else {
        loadedImages.set(src, img);
        resolve(img);
      }
    };

    img.onload = finalize;
    img.onerror = (err) => {
      imageCache.delete(src);
      reject(err);
    };
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      finalize();
    }
  });

  imageCache.set(src, promise);
  return promise;
}

export function getCachedImage(src: string): HTMLImageElement | undefined {
  const img = loadedImages.get(src);
  return img && img.complete && img.naturalWidth > 0 ? img : undefined;
}

let primaryPreloadPromise: Promise<void> | null = null;
let secondaryTriggered = false;

/**
 * Starts downloading & decoding the 3 primary hero triptych images (Swiss Alps,
 * Makkah, Mediterranean) at highest priority immediately, then warms the remaining
 * 3 rotating city slides right after so they never compete for initial bandwidth.
 */
export function preloadPrimaryHeroImages(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.resolve();
  }

  if (!primaryPreloadPromise) {
    const primaryUrls = PRIMARY_HERO_SLIDE_INDICES.map(
      (idx) => WORLD_CITY_SLIDES[idx]?.image
    ).filter((url): url is string => Boolean(url));

    primaryPreloadPromise = Promise.allSettled(
      primaryUrls.map((url) => loadDecodedImage(url, 'high'))
    ).then(() => {
      if (!secondaryTriggered) {
        secondaryTriggered = true;
        SECONDARY_HERO_SLIDE_INDICES.forEach((idx) => {
          const url = WORLD_CITY_SLIDES[idx]?.image;
          if (url) {
            loadDecodedImage(url, 'low').catch(() => undefined);
          }
        });
      }
    });
  }

  return primaryPreloadPromise;
}
