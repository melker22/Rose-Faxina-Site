/** 24×24 stroke icons, drawn for this site. */
export const icons = {
  wa: '<path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z"/><path d="M9 8.6c0 3.4 3 6.4 6.4 6.4l1-1.6-2.2-1-1 .9c-1.2-.5-2.1-1.4-2.6-2.6l.9-1-1-2.2L9 8.6z"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<circle cx="9" cy="8" r="4"/><path d="M2.5 20c.8-3.5 3.3-5.5 6.5-5.5 1.5 0 2.8.4 3.9 1.2M15 18l2.2 2.2L21.5 16"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  shield: '<path d="M12 3l8 3v5c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>',
  feather: '<path d="M20 4c-8 0-13 5-13 12v4M7 16c7 1 13-4 13-12M10 13h6"/>',
  broom: '<path d="M20 3l-8 8M9.5 9.5l5 5M9 10l-6 6 5 5 6-6M6 17l2 2M8 15l2 2"/>',
  bucket: '<path d="M4 9h16l-1.8 11H5.8L4 9zM6 9a6 6 0 0 1 12 0M4 13h16"/>',
  home: '<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>',
  ruler: '<path d="M3 16L16 3l5 5L8 21l-5-5zM7 12l2 2M10 9l2 2M13 6l2 2"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
  pin: '<path d="M12 21s7-5.5 7-11a7 7 0 0 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  insta: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  face: '<path d="M14 21v-8h3l.5-3.5H14V7.5c0-1.2.5-2 2.2-2H18V2.3A22 22 0 0 0 15.2 2C12.4 2 11 3.6 11 6.5v3H8V13h3v8"/>',
} as const;

export type IconName = keyof typeof icons;
