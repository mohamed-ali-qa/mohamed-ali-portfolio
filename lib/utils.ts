export { cn } from "cn";

export const toExternal = (url: string) =>
  /^https?:\/\//i.test(url) ? url : `https://${url}`;