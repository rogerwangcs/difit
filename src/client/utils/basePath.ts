/**
 * The URL path prefix difit is served under, without a trailing slash. Empty when difit is served from the root.
 * A reverse proxy can mount the app at a prefix such as /review/15666/ as long as the page URL ends with a slash,
 * because the built assets are relative and the document URL then carries the prefix.
 */
export function getBasePath(baseUri: string = document.baseURI): string {
  const { pathname } = new URL('.', baseUri);
  return pathname.replace(/\/+$/, '');
}

// Only root-absolute paths such as /api/diff are prefixed. Protocol-relative (//host) and full URLs pass through.
export function withBasePath(path: string, basePath: string = getBasePath()): string {
  if (!basePath || !path.startsWith('/') || path.startsWith('//')) return path;
  return `${basePath}${path}`;
}

/**
 * Prefixes every root-absolute fetch and EventSource URL with the base path, so the many call sites that use
 * paths like /api/diff and /reviewd/submit keep working when the app is mounted below the origin root.
 * Does nothing at the root.
 */
export function installBasePath(): void {
  const basePath = getBasePath();
  if (!basePath) return;

  const originalFetch = window.fetch.bind(window);
  window.fetch = (input, init) => {
    if (typeof input === 'string') return originalFetch(withBasePath(input, basePath), init);
    return originalFetch(input, init);
  };

  const OriginalEventSource = window.EventSource;
  class PrefixedEventSource extends OriginalEventSource {
    constructor(url: string | URL, init?: EventSourceInit) {
      super(typeof url === 'string' ? withBasePath(url, basePath) : url, init);
    }
  }
  window.EventSource = PrefixedEventSource;
}
