/** Scroll-scrubbed portfolio film frames, extracted from 1.mp4 at 24 fps. */
export const SOURCE_FRAME_COUNT = 240;
export const OUTPUT_FPS = 30;
export const FRAME_COUNT = Math.round(((SOURCE_FRAME_COUNT - 1) / 24) * OUTPUT_FPS) + 1;
export const FPS = OUTPUT_FPS;
export const DURATION = (FRAME_COUNT - 1) / FPS;

export type FrameSet = 'portfolio' | 'portfolio-mobile';

/** Use the full-resolution source on phones too; the 720px source suits 2x displays. */
export const frameUrl = (_set: FrameSet, i: number) =>
  `${import.meta.env.BASE_URL}frames/portfolio_${String(i + 1).padStart(4, '0')}.webp`;

function loadOrder(count: number, priority: number[]): number[] {
  const seen = new Set<number>();
  const order: number[] = [];
  const push = (i: number) => {
    if (i < 0 || i >= count || seen.has(i)) return;
    seen.add(i);
    order.push(i);
  };
  priority.forEach(push);
  for (let stride = 32; stride >= 1; stride /= 2) {
    for (let i = 0; i < count; i += stride) push(i);
  }
  push(count - 1);
  return order;
}

function loadOne(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    img.decode().then(() => resolve(img), () => (img.complete ? resolve(img) : (img.onload = () => resolve(img))));
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
  });
}

/** Load the opening frame, then stream the rest coarse-to-fine. */
export function loadFrames(
  set: FrameSet,
  priority: number[],
  onFrame: (index: number, img: HTMLImageElement) => void,
) {
  const queue = loadOrder(FRAME_COUNT, priority);
  let cancelled = false;

  const worker = async () => {
    while (!cancelled && queue.length) {
      const i = queue.shift()!;
      const sourceIndex = Math.min(SOURCE_FRAME_COUNT - 1, Math.round(i * 24 / OUTPUT_FPS));
      try {
        const src = frameUrl(set, sourceIndex);
        const img = imagesBySource.get(src) ?? await loadOne(src);
        imagesBySource.set(src, img);
        if (!cancelled) onFrame(i, img);
      } catch {
        // A missing frame is skipped; the renderer draws its nearest neighbour.
      }
    }
  };

  const first = queue.shift()!;
  const imagesBySource = new Map<string, HTMLImageElement>();
  loadOne(frameUrl(set, 0))
    .then((img) => {
      imagesBySource.set(frameUrl(set, 0), img);
      if (!cancelled) onFrame(first, img);
    })
    .catch(() => {})
    .finally(() => {
      for (let k = 0; k < 6; k++) void worker();
    });

  return () => {
    cancelled = true;
  };
}
