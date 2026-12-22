/** Files in public/ need the GitHub Pages prefix. next/link adds it by itself; plain links and images do not. */
export const asset = (path: string) => `/portfolio${path}`;
