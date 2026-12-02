import { EMAIL_PATTERN, JSON_HEADERS, LIMITS, SENDER_NAME } from "./constants";
import type { ContactPayload, Env } from "./types";

const reply = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

const parse = async (request: Request): Promise<ContactPayload | null> => {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    return {
      topic: clean(body.topic, LIMITS.topic),
      name: clean(body.name, LIMITS.name),
      email: clean(body.email, LIMITS.email),
      message: clean(body.message, LIMITS.message),
      company_website: clean(body.company_website, LIMITS.name),
    };
  } catch {
    return null;
  }
};

const isValid = (payload: ContactPayload) =>
  payload.name.length > 0 && payload.message.length > 0 && EMAIL_PATTERN.test(payload.email);

export const handleContact = async (request: Request, env: Env) => {
  if (request.method !== "POST") return reply(405, { ok: false, error: "method_not_allowed" });

  const payload = await parse(request);
  if (!payload) return reply(400, { ok: false, error: "invalid_json" });
  if (payload.company_website) return reply(200, { ok: true });
  if (!isValid(payload)) return reply(422, { ok: false, error: "invalid_fields" });

  try {
    await env.EMAIL.send({
      to: env.CONTACT_TO,
      from: { email: env.CONTACT_FROM, name: SENDER_NAME },
      replyTo: { email: payload.email, name: payload.name },
      subject: `Portfolio · ${payload.topic || "Contact"} · ${payload.name}`,
      text: [`Topic: ${payload.topic}`, `Name: ${payload.name}`, `Email: ${payload.email}`, "", payload.message].join("\n"),
    });
    return reply(200, { ok: true });
  } catch {
    return reply(502, { ok: false, error: "send_failed" });
  }
};
