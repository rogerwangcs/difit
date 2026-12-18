const BREAKPOINTS = {
  mobileMax: 767,
  // A phone held sideways is wide enough for the desktop layout but has almost no height for a two row header.
  shortMax: 500,
  desktopMin: 1024,
} as const;

export const MEDIA_QUERIES = {
  mobile: `(max-width: ${BREAKPOINTS.mobileMax}px), (max-height: ${BREAKPOINTS.shortMax}px) and (pointer: coarse)`,
  desktop: `(min-width: ${BREAKPOINTS.desktopMin}px)`,
} as const;
