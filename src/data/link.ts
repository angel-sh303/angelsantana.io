// Prefix an internal path with the configured base (needed while hosted under /angelsantana.io).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const link = (path: string) => `${base}${path.startsWith('/') ? path : `/${path}`}`;
