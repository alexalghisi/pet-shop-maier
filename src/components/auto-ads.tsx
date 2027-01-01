import { type ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useRouterState } from "@tanstack/react-router";
import { AdsterraSlot } from "@/components/ads";
import { findGaps, pickSpots } from "@/lib/ad-spots";

const AD_SELECTOR = "[data-adsterra-slot]";
/** Closer than about half a phone screen, two ads would crowd the text. */
const MIN_DISTANCE = 400;
const START_DELAY_MS = 1500;
const RETRY_MS = 1000;
const MAX_TRIES = 12;

/**
 * True once React has taken over a server-rendered element. Adding a slot next to one it has not
 * reached yet would make React discard and redraw the whole page.
 */
const isHydrated = (el: HTMLElement) =>
  Object.keys(el).some((key) => key.startsWith("__reactFiber$"));

const ADS: ((wide: boolean) => ReactNode)[] = [
  () => <AdsterraSlot kind="native" />,
  (wide) => (wide ? <AdsterraSlot /> : <AdsterraSlot kind="native" />),
];

type Spot = { host: HTMLElement; wide: boolean };

/**
 * Doubles the ads of a content page: counts the ones its route already shows and adds as many
 * again, spread between full-width blocks. A page without ads gets none. New slots are placed only
 * below the visible part of the screen, so nothing moves while the visitor reads.
 */
export function AutoAds() {
  const pathname = useRouterState({
    select: (s) => (s.resolvedLocation ?? s.location).pathname,
  });
  const [spots, setSpots] = useState<Spot[]>([]);

  useEffect(() => {
    let hosts: HTMLElement[] = [];
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    const place = () => {
      const root = document.querySelector<HTMLElement>("main") ?? document.body;
      const top = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
      const ads = Array.from(document.querySelectorAll(AD_SELECTOR));
      if (ads.length === 0) return;
      const minWidth = Math.min(600, window.innerWidth * 0.7);
      const fold = window.scrollY + window.innerHeight;
      const found = findGaps(root, AD_SELECTOR, minWidth);
      const blocks = found.filter(isHydrated);
      if (blocks.length === 0 && found.length > 0 && ++tries < MAX_TRIES) {
        timer = setTimeout(place, RETRY_MS);
        return;
      }
      const gaps = blocks
        .map((el, index) => ({ index, top: top(el) + el.offsetHeight }))
        .filter((gap) => gap.top > fold);
      const next = pickSpots(gaps, ads.map(top), ads.length, MIN_DISTANCE).flatMap(({ index }) => {
        const block = blocks[index];
        if (!block) return [];
        const host = document.createElement("div");
        host.setAttribute("data-auto-ad", "");
        host.style.width = "100%";
        block.after(host);
        return [{ host, wide: block.offsetWidth >= 728 || window.innerWidth < 768 }];
      });
      hosts = next.map(({ host }) => host);
      setSpots(next);
    };
    timer = setTimeout(place, START_DELAY_MS);
    return () => {
      clearTimeout(timer);
      hosts.forEach((host) => host.remove());
      setSpots([]);
    };
  }, [pathname]);

  return spots.map(({ host, wide }, i) =>
    createPortal(ADS[i % ADS.length]?.(wide), host, String(i)),
  );
}
