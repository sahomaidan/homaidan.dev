const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Path to a file in public/, wherever the site is served from. */
export const asset = (file: string) => `${basePath}${file}`;
