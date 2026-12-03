import { CONTACT_PATH } from "./constants";
import { handleContact } from "./contact";
import { redirectToCanonical } from "./redirect";
import type { Env } from "./types";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const redirect = redirectToCanonical(url);
    if (redirect) return redirect;
    if (url.pathname === CONTACT_PATH) return handleContact(request, env);
    return env.ASSETS.fetch(request);
  },
};
