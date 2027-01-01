export type Gap = { top: number; index: number };

/**
 * Picks up to `count` gaps for extra ads, each time the one farthest from every ad already on the
 * page, so the ads end up spread evenly. Stops when no gap is at least `minDistance` px away.
 */
export function pickSpots(
  gaps: readonly Gap[],
  adTops: readonly number[],
  count: number,
  minDistance: number,
): Gap[] {
  const taken = [...adTops];
  const chosen: Gap[] = [];
  while (chosen.length < count) {
    let best: Gap | undefined;
    let bestDistance = minDistance;
    for (const gap of gaps) {
      const distance = Math.min(...taken.map((top) => Math.abs(top - gap.top)));
      if (distance >= bestDistance && (!best || distance > bestDistance)) {
        best = gap;
        bestDistance = distance;
      }
    }
    if (!best) break;
    chosen.push(best);
    taken.push(best.top);
  }
  return chosen.sort((a, b) => a.top - b.top);
}

// Never inside these blocks, where an ad would get in the way of reading or controls.
const CLOSED = "form,table,ul,ol,dl,details,pre,figure,[role=tablist]";
/** Neither inside nor right after these. */
const SKIPPED = "nav,header,footer,aside,button,a,dialog,[role=dialog]";
const MAX_DEPTH = 8;

/** Elements of the page after which an ad fits: between two full-width blocks, never after a title. */
export function findGaps(root: HTMLElement, adSelector: string, minWidth: number): HTMLElement[] {
  const found: HTMLElement[] = [];
  const visit = (parent: HTMLElement, depth: number) => {
    const style = getComputedStyle(parent);
    const stacked =
      style.display === "block" ||
      style.display === "flow-root" ||
      (style.display === "flex" && style.flexDirection === "column");
    const children = Array.from(parent.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement && el.offsetHeight > 20,
    );
    children.forEach((el, i) => {
      if (el.matches(SKIPPED) || el.matches(adSelector)) return;
      const next = children[i + 1];
      const position = getComputedStyle(el).position;
      const fits =
        stacked &&
        next &&
        !next.matches(adSelector) &&
        !/^H[1-6]$/.test(el.tagName) &&
        (position === "static" || position === "relative") &&
        el.offsetWidth >= minWidth;
      if (fits) found.push(el);
      if (depth < MAX_DEPTH && !el.matches(CLOSED)) visit(el, depth + 1);
    });
  };
  visit(root, 0);
  return found;
}
