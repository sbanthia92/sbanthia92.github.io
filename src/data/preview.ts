import { existsSync } from 'node:fs';

// Link preview image for a page: public/og/<name>.png, or the shared home image when there is none.
export const previewImage = (name = 'home') =>
  `/og/${existsSync(`public/og/${name}.png`) ? name : 'home'}.png`;
