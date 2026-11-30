'use client';

import React, { useEffect, useRef, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

const SCROLL_PREFIX = 'mpkv_scroll_v2_';

function normalizePath(rawPath: string): string {
  if (!rawPath) return '/';
  try {
    const url = new URL(rawPath, 'http://localhost');
    const path = url.pathname.toLowerCase().replace(/\/+$/, '') || '/';
    return `${path}${url.search}`;
  } catch {
    return rawPath.toLowerCase().replace(/\/+$/, '') || '/';
  }
}

function getStoredScrollY(key: string): number | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    const val = sessionStorage.getItem(`${SCROLL_PREFIX}${key}`);
    if (val !== null) {
      const num = Number.parseInt(val, 10);
      return Number.isFinite(num) ? num : undefined;
    }
  } catch {
    // sessionStorage might be restricted
  }
  return undefined;
}

function storeScrollY(key: string, y: number): void {
  if (typeof window === 'undefined') return;
  try {
    const safeY = Math.max(0, Math.round(y));
    sessionStorage.setItem(`${SCROLL_PREFIX}${key}`, String(safeY));
  } catch {
    // sessionStorage quota or restriction
  }
}

function ScrollResetHandler() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const lastPopStateTimeRef = useRef<number>(0);
  const popStateTargetYRef = useRef<number | null>(null);
  const activePathRef = useRef<string>('');
  const previousPathRef = useRef<string>('');
  const isDepartingRef = useRef<boolean>(false);
  const activeTimersRef = useRef<(number | ReturnType<typeof setTimeout>)[]>([]);

  const clearActiveTimers = () => {
    activeTimersRef.current.forEach(id => {
      clearTimeout(id as any);
      cancelAnimationFrame(id as any);
    });
    activeTimersRef.current = [];
  };

  const scheduleTimer = (fn: () => void, delayMs?: number) => {
    if (typeof delayMs === 'number' && delayMs > 0) {
      const id = setTimeout(fn, delayMs);
      activeTimersRef.current.push(id);
    } else {
      const id = requestAnimationFrame(fn);
      activeTimersRef.current.push(id);
    }
  };

  // 1. Initial setup & continuous scroll position tracking
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // Intercept pushState to guarantee forward navigation clears any popstate token
    const originalPushState = window.history.pushState;
    window.history.pushState = function (...args) {
      lastPopStateTimeRef.current = 0;
      popStateTargetYRef.current = null;
      return originalPushState.apply(this, args);
    };

    const saveActiveScroll = () => {
      if (isDepartingRef.current) return;
      const path = activePathRef.current;
      if (!path) return;
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      
      // Save to sessionStorage
      storeScrollY(path, y);

      // Save to window.history.state
      try {
        if (window.history.state) {
          window.history.replaceState({ ...window.history.state, __mpkv_scroll__: y }, '');
        }
      } catch {
        // history state serialization safety
      }
    };

    // Track scroll events with requestAnimationFrame throttle
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          saveActiveScroll();
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Track departure clicks on any link or button to guarantee saving exact scroll for Back navigation
    const handleDeparture = (e: Event) => {
      // Clear popstate token so forward clicks can NEVER be mistaken for Back
      lastPopStateTimeRef.current = 0;
      popStateTargetYRef.current = null;

      // 1. Immediately record departing page's exact scroll position
      const path = activePathRef.current;
      if (path && !isDepartingRef.current) {
        const currentY = window.scrollY || document.documentElement.scrollTop || 0;
        storeScrollY(path, currentY);
        try {
          if (window.history.state) {
            window.history.replaceState({ ...window.history.state, __mpkv_scroll__: currentY }, '');
          }
        } catch {
          // history safety
        }
      }

      const target = (e.target as HTMLElement)?.closest('a, button');
      if (target) {
        const href = target.getAttribute('href');
        // If internal forward navigation
        if (
          href &&
          !href.startsWith('http') &&
          !href.startsWith('mailto:') &&
          !href.startsWith('tel:')
        ) {
          isDepartingRef.current = true;
          clearActiveTimers();
          // Reset target URL's stored scroll so clicking it again ALWAYS starts fresh at 0
          const targetPath = normalizePath(href);
          storeScrollY(targetPath, 0);
        }
      }
    };
    document.addEventListener('click', handleDeparture, { capture: true, passive: true });
    document.addEventListener('touchstart', handleDeparture, { capture: true, passive: true });
    window.addEventListener('beforeunload', saveActiveScroll);
    window.addEventListener('pagehide', saveActiveScroll);

    // Listen for browser Back / Forward (popstate) actions
    const handlePopState = (e: PopStateEvent) => {
      clearActiveTimers();
      lastPopStateTimeRef.current = Date.now();
      
      // Try to read scroll from popstate event state or history state
      const stateY = e.state?.__mpkv_scroll__ ?? (window.history.state as any)?.__mpkv_scroll__;
      const targetPath = normalizePath(window.location.pathname + window.location.search);
      const fallbackY = getStoredScrollY(targetPath);

      const targetY = typeof stateY === 'number' ? stateY : (typeof fallbackY === 'number' ? fallbackY : 0);
      popStateTargetYRef.current = targetY;

      // Immediately attempt scroll restoration on popstate
      if (targetY > 0) {
        window.scrollTo({
          top: targetY,
          left: 0,
          behavior: 'instant' as ScrollBehavior,
        });
      }
    };
    window.addEventListener('popstate', handlePopState);

    return () => {
      clearActiveTimers();
      window.history.pushState = originalPushState;
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleDeparture, { capture: true });
      document.removeEventListener('touchstart', handleDeparture, { capture: true });
      window.removeEventListener('beforeunload', saveActiveScroll);
      window.removeEventListener('pagehide', saveActiveScroll);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // 2. Route Change Execution
  useEffect(() => {
    clearActiveTimers();
    isDepartingRef.current = false;

    // Re-enforce manual scroll restoration on every route change to prevent browser interference
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const rawPath = `${pathname}${searchParams?.toString() ? `?${searchParams.toString()}` : ''}`;
    const currentPath = normalizePath(rawPath);
    
    // Check if this route transition was triggered by a browser Back / Forward (within last 800ms)
    const isPopState = (Date.now() - lastPopStateTimeRef.current) < 800;
    const targetBackY = popStateTargetYRef.current;
    const isSamePage = previousPathRef.current === currentPath;

    // Reset popstate token immediately so it can never leak to subsequent navigations
    lastPopStateTimeRef.current = 0;
    popStateTargetYRef.current = null;
    activePathRef.current = currentPath;
    previousPathRef.current = currentPath;

    // Check for in-page section anchor (only when navigating within the SAME page)
    const hash = typeof window !== 'undefined' ? window.location.hash : '';

    const root = document.documentElement;
    const originalScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';

    if (isSamePage && hash) {
      // In-page anchor hash navigation on the SAME page
      const targetId = hash.replace(/^#/, '');
      const scrollToHash = () => {
        const el = document.getElementById(targetId) || document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'instant', block: 'start' });
          return true;
        }
        return false;
      };

      if (!scrollToHash()) {
        scheduleTimer(() => {
          if (!scrollToHash()) {
            scheduleTimer(scrollToHash, 60);
          }
        });
      }
    } else if (isPopState) {
      // BROWSER BACK / FORWARD NAVIGATION: Restore exact scroll where clicked from
      const resolvedY = typeof targetBackY === 'number' ? targetBackY : (getStoredScrollY(currentPath) ?? 0);

      if (resolvedY > 0) {
        // Adaptive restoration loop: handles dynamic component hydration and expanding DOM height
        let attempts = 0;
        const maxAttempts = 14; // ~600ms window

        const applyBackScroll = () => {
          attempts++;
          const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
          const scrollTarget = Math.min(resolvedY, maxScroll);

          window.scrollTo({
            top: scrollTarget,
            left: 0,
            behavior: 'instant' as ScrollBehavior,
          });

          // If document hasn't reached full height yet, schedule next check
          if (maxScroll < resolvedY && attempts < maxAttempts) {
            scheduleTimer(applyBackScroll, 40);
          }
        };

        applyBackScroll();
        scheduleTimer(applyBackScroll);
        scheduleTimer(applyBackScroll, 40);
        scheduleTimer(applyBackScroll, 100);
        scheduleTimer(applyBackScroll, 220);
        scheduleTimer(applyBackScroll, 450);
      } else {
        // Fallback to top if no scroll was recorded
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'instant' as ScrollBehavior,
        });
      }
    } else {
      // FORWARD NAVIGATION (Link Click / Button / Redirection / New Subpage):
      // ALWAYS load firmly from the very top (0, 0)
      storeScrollY(currentPath, 0);
      try {
        if (window.history.state) {
          window.history.replaceState({ ...window.history.state, __mpkv_scroll__: 0 }, '');
        }
      } catch {
        // history safety
      }

      const pinToTop = () => {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'instant' as ScrollBehavior,
        });
        if (document.documentElement) {
          document.documentElement.scrollTop = 0;
        }
        if (document.body) {
          document.body.scrollTop = 0;
        }
      };

      pinToTop();
      scheduleTimer(pinToTop);
      scheduleTimer(pinToTop, 25);
      scheduleTimer(pinToTop, 60);
      scheduleTimer(pinToTop, 120);
      scheduleTimer(pinToTop, 250);
      scheduleTimer(pinToTop, 450);
    }

    // Restore root scroll behavior on next frame
    scheduleTimer(() => {
      root.style.scrollBehavior = originalScrollBehavior;
    });
  }, [pathname, searchParams]);

  return null;
}

export const InstantPageScrollManager: React.FC = () => {
  return (
    <Suspense fallback={null}>
      <ScrollResetHandler />
    </Suspense>
  );
};
