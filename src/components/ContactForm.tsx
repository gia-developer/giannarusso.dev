import { motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { EASE_SOFT, FORM_ENDPOINT } from "../constants";
import { useLanguage } from "../i18n/LanguageContext";
import type { FormStatus } from "../types";
import { Button } from "./Button";

const FIELD =
  "rounded-2xl border border-ink-100 bg-ink-50 px-4 py-3.5 font-sans text-base normal-case tracking-normal text-ink-900 outline-none transition placeholder:text-ink-400 focus:border-lavender-600 focus:shadow-[0_0_0_4px_var(--color-lavender-100)]";

export const ContactForm = () => {
  const { t } = useLanguage();
  const copy = t.contact;
  const [topic, setTopic] = useState(0);
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!FORM_ENDPOINT) {
      setStatus("unavailable");
      return;
    }
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Portfolio · ${copy.topics[topic]}`,
          _gotcha: data.get("company_website"),
          topic: copy.topics[topic],
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  const feedback = status === "sent" ? copy.sent : status === "error" ? copy.error : status === "unavailable" ? copy.unavailable : "";

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, scaleX: 0.85, scaleY: 0.3, borderRadius: 999 }}
      animate={{ opacity: 1, scaleX: 1, scaleY: 1, borderRadius: 32 }}
      transition={{ duration: 0.6, ease: EASE_SOFT }}
      className="flex w-full max-w-[560px] flex-col gap-5 border border-ink-100 bg-white px-5 py-6 text-left shadow-float lg:p-8"
    >
      <h3 className="flex items-center gap-2.5 text-xl font-semibold">
        <i className="grid size-8 place-items-center rounded-full bg-neon-400 text-sm not-italic">✓</i>
        {copy.formTitle}
      </h3>
      <div className="flex flex-wrap gap-2">
        {copy.topics.map((item, index) => (
          <button
            key={item}
            type="button"
            aria-pressed={topic === index}
            onClick={() => setTopic(index)}
            className={`label-mono rounded-full border px-3 py-1.5 transition-colors duration-200 ${topic === index ? "border-lavender-600 bg-lavender-100 text-lavender-600" : "border-ink-100 bg-white text-ink-600"}`}
          >
            {item}
          </button>
        ))}
      </div>
      <label className="label-mono flex flex-col gap-2 text-ink-600">
        {copy.name}
        <input name="name" required autoComplete="name" placeholder={copy.namePlaceholder} className={FIELD} />
      </label>
      <label className="label-mono flex flex-col gap-2 text-ink-600">
        {copy.email}
        <input name="email" type="email" required autoComplete="email" placeholder={copy.emailPlaceholder} className={FIELD} />
      </label>
      <label className="label-mono flex flex-col gap-2 text-ink-600">
        {copy.message}
        <textarea name="message" rows={4} required placeholder={copy.messagePlaceholder} className={`resize-none ${FIELD}`} />
      </label>
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <Button type="submit" disabled={status === "sending" || status === "sent"}>
        {status === "sending" ? copy.sending : copy.send}
      </Button>
      {feedback && (
        <p role="status" className="text-center text-sm text-ink-600">
          {feedback}
        </p>
      )}
    </motion.form>
  );
};
