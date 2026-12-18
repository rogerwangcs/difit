import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';

import type { CommentThread } from '../../types/diff';

interface DiffMinimapProps {
  containerRef: RefObject<HTMLElement | null>;
  threads: CommentThread[];
}

interface MinimapMetrics {
  scrollHeight: number;
  clientHeight: number;
  scrollTop: number;
  markers: Array<{ id: string; y: number; kind: CommentThread['kind'] }>;
}

const EMPTY_METRICS: MinimapMetrics = {
  scrollHeight: 0,
  clientHeight: 0,
  scrollTop: 0,
  markers: [],
};

function offsetWithin(container: HTMLElement, element: Element): number {
  return (
    element.getBoundingClientRect().top -
    container.getBoundingClientRect().top +
    container.scrollTop
  );
}

function findFileElement(container: HTMLElement, filePath: string): Element | null {
  for (const node of container.querySelectorAll('[data-file-path]')) {
    if (node.getAttribute('data-file-path') === filePath) return node;
  }
  return null;
}

function measure(container: HTMLElement, threads: CommentThread[]): MinimapMetrics {
  const markers = threads.map((thread) => {
    // Files render lazily, so fall back to the file's own box when its thread card is not mounted.
    const target =
      container.querySelector(`#comment-thread-${CSS.escape(thread.id)}`) ??
      findFileElement(container, thread.file);
    return { id: thread.id, y: target ? offsetWithin(container, target) : 0, kind: thread.kind };
  });

  return {
    scrollHeight: container.scrollHeight,
    clientHeight: container.clientHeight,
    scrollTop: container.scrollTop,
    markers,
  };
}

/**
 * Thin, transparent overview of the open diff beside the scrollbar: a box for the
 * visible region and a dot for each comment thread. Click or drag to scroll.
 */
export function DiffMinimap({ containerRef, threads }: DiffMinimapProps) {
  const [metrics, setMetrics] = useState<MinimapMetrics>(EMPTY_METRICS);
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const threadsRef = useRef(threads);
  threadsRef.current = threads;

  const update = useCallback(() => {
    if (frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      const container = containerRef.current;
      if (container) setMetrics(measure(container, threadsRef.current));
    });
  }, [containerRef]);

  useLayoutEffect(() => {
    update();
  }, [threads, update]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(container);
    if (container.firstElementChild) observer.observe(container.firstElementChild);
    update();

    return () => {
      container.removeEventListener('scroll', update);
      observer.disconnect();
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    };
  }, [containerRef, update]);

  const scrollToTrackY = useCallback(
    (clientY: number) => {
      const container = containerRef.current;
      const track = trackRef.current;
      if (!container || !track) return;
      const rect = track.getBoundingClientRect();
      if (rect.height === 0) return;
      const ratio = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
      container.scrollTop = ratio * container.scrollHeight - container.clientHeight / 2;
    },
    [containerRef],
  );

  const { scrollHeight, clientHeight, scrollTop, markers } = metrics;
  if (scrollHeight <= clientHeight || scrollHeight === 0) return null;

  const pct = (value: number) => `${(value / scrollHeight) * 100}%`;

  return (
    <div
      ref={trackRef}
      data-testid="diff-minimap"
      aria-hidden="true"
      className="absolute bottom-0 right-3 top-0 z-20 w-3 cursor-pointer select-none"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        scrollToTrackY(e.clientY);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) scrollToTrackY(e.clientY);
      }}
      onPointerUp={(e) => e.currentTarget.releasePointerCapture(e.pointerId)}
    >
      <div
        data-testid="diff-minimap-viewport"
        className="pointer-events-none absolute inset-x-0 rounded-sm border border-github-text-muted/40 bg-github-text-muted/15"
        style={{ top: pct(scrollTop), height: pct(clientHeight) }}
      />
      {markers.map((marker) => (
        <span
          key={marker.id}
          data-testid="diff-minimap-marker"
          className={`pointer-events-none absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full ${
            marker.kind === 'question' ? 'bg-blue-400' : 'bg-yellow-400'
          }`}
          style={{ top: pct(marker.y) }}
        />
      ))}
    </div>
  );
}
