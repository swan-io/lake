// Contrast ratio (WCAG 2) between two CSS colours as the browser computes them: "rgb(…)" or "rgba(…)".
const channels = (color: string) => (color.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);

const luminance = (color: string) => {
  const [r = 0, g = 0, b = 0] = channels(color).map(value => {
    const v = value / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrastRatio = (a: string, b: string) => {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

export const toHex = (color: string) => {
  const [r = 0, g = 0, b = 0] = channels(color);
  return `#${[r, g, b].map(value => Math.round(value).toString(16).padStart(2, "0")).join("")}`;
};
