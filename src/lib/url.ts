import { site } from '../data/site';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Link inside the site. Works on idealankit.me and on a preview copy in a sub-folder. */
export const link = (path: string) => (path.startsWith('/') ? base + path : path);

/** Full public address, always on idealankit.me. */
export const abs = (path: string) => site.url + path;

export const isPreview = base !== '';
