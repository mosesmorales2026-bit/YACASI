function hexToRgb(hex: string): [number, number, number] {
  const normalized = hex.replace("#", "");
  if (normalized.length !== 6) {
    throw new Error(`Invalid hex color: ${hex}`);
  }

  return [
    parseInt(normalized.slice(0, 2), 16),
    parseInt(normalized.slice(2, 4), 16),
    parseInt(normalized.slice(4, 6), 16),
  ];
}

function channelToLuminance(channel: number): number {
  const value = channel / 255;
  return value <= 0.03928
    ? value / 12.92
    : Math.pow((value + 0.055) / 1.055, 2.4);
}

export function relativeLuminance(hex: string): number {
  const [red, green, blue] = hexToRgb(hex);
  return (
    0.2126 * channelToLuminance(red) +
    0.7152 * channelToLuminance(green) +
    0.0722 * channelToLuminance(blue)
  );
}

export function contrastRatio(
  foreground: string,
  background: string
): number {
  const lighter = Math.max(
    relativeLuminance(foreground),
    relativeLuminance(background)
  );
  const darker = Math.min(
    relativeLuminance(foreground),
    relativeLuminance(background)
  );
  return (lighter + 0.05) / (darker + 0.05);
}

export function passesNormalTextContrast(
  foreground: string,
  background: string
): boolean {
  return contrastRatio(foreground, background) >= 4.5;
}

export function passesLargeTextContrast(
  foreground: string,
  background: string
): boolean {
  return contrastRatio(foreground, background) >= 3;
}
