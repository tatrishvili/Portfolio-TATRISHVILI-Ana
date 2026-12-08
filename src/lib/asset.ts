/**
 * URL of a file in /public, e.g. asset("models/girl.glb").
 * Using Vite's BASE_URL keeps it working if the site is hosted in a sub-folder.
 */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
