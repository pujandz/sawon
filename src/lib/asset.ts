const base = (process.env.NEXT_PUBLIC_ASSET_URL ?? '').replace(/\/$/, '');

/** Case pictures and clips: from the R2 bucket when it is set up, from this site otherwise. */
export const asset = (path: string) => base + path;
