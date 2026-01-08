const iconColors = [
  '#5856d6',
  '#007aff',
  '#ff9500',
  '#ff3b30',
  '#af52de',
  '#32ade6',
  '#34c759',
  '#ff2d55',
];

export function getRandomIconColor(seed?: string): string {
  if (seed) {
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = seed.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % iconColors.length;
    return iconColors[index];
  }

  return iconColors[Math.floor(Math.random() * iconColors.length)];
}
