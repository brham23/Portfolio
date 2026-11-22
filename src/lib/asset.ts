/** Prefix a /public path with the deployment base path (needed when hosted under a sub-path). */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
