export type EmailAddress = {
  email: string;
  name: string;
};

export type OutgoingEmail = {
  to: string;
  from: EmailAddress;
  replyTo: EmailAddress;
  subject: string;
  text: string;
};

export type Env = {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  EMAIL: { send: (message: OutgoingEmail) => Promise<{ messageId: string }> };
  CONTACT_TO: string;
  CONTACT_FROM: string;
};

export type ContactPayload = {
  topic: string;
  name: string;
  email: string;
  message: string;
  company_website?: string;
};
