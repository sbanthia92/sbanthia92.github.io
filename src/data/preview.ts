import { existsSync } from 'node:fs';

// Link preview image for a page: public/og/<name>.png for the first name that has one, or the shared home image.
export const previewImage = (names: string | (string | undefined)[] = []) =>
  `/og/${[names].flat().find((name) => name && existsSync(`public/og/${name}.png`)) ?? 'home'}.png`;
