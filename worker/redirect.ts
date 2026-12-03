import { CANONICAL_HOST, PERMANENT_REDIRECT, WWW_HOST } from "./constants";

export const redirectToCanonical = (url: URL): Response | null => {
  if (url.hostname !== WWW_HOST) return null;
  const target = new URL(url.toString());
  target.hostname = CANONICAL_HOST;
  return Response.redirect(target.toString(), PERMANENT_REDIRECT);
};
