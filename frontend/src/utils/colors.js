function hexToRgb(hex) {
  const m = hex.replace('#', '');
  return {
    r: parseInt(m.substring(0, 2), 16),
    g: parseInt(m.substring(2, 4), 16),
    b: parseInt(m.substring(4, 6), 16)
  };
}

function lighten(hex, amt = 0) {
  const { r, g, b } = hexToRgb(hex);
  const nr = Math.min(255, Math.round(r + (255 - r) * amt));
  const ng = Math.min(255, Math.round(g + (255 - g) * amt));
  const nb = Math.min(255, Math.round(b + (255 - b) * amt));
  return `#${[nr, ng, nb].map((v) => v.toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

function darken(hex, amt = 0) {
  const { r, g, b } = hexToRgb(hex);
  const nr = Math.max(0, Math.round(r * (1 - amt)));
  const ng = Math.max(0, Math.round(g * (1 - amt)));
  const nb = Math.max(0, Math.round(b * (1 - amt)));
  return `#${[nr, ng, nb].map((v) => v.toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

function getGradient(hex) {
  const from = darken(hex, 0.1);
  const to = lighten(hex, 0.35);
  return `linear-gradient(135deg, ${from} 0%, ${to} 100%)`;
}

export { hexToRgb, lighten, darken, getGradient };
