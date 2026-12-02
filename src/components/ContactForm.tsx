import { AnimatePresence, motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { EASE_SOFT, FORM_ENDPOINT, FORM_LIMITS } from "../constants";
import { useLanguage } from "../i18n/LanguageContext";
import type { ContactErrors, ContactField, ContactValues, FormStatus } from "../types";
import { validateContact } from "../utils/validation";
import { Button } from "./Button";
import { FormField } from "./FormField";

const EMPTY: ContactValues = { name: "", email: "", message: "" };

const Spinner = () => <span aria-hidden className="size-4 animate-spin-slow rounded-full border-2 border-white/30 border-t-neon-400" />;

export const ContactForm = () => {
  const { t } = useLanguage();
  const copy = t.contact;
  const [topic, setTopic] = useState(0);
  const [values, setValues] = useState<ContactValues>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [honeypot, setHoneypot] = useState("");
  const [attempt, setAttempt] = useState(0);
  const sending = status === "sending";

  const change = (field: ContactField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      setAttempt((current) => current + 1);
      const first = (Object.keys(found) as ContactField[])[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ topic: copy.topics[topic], ...values, company_website: honeypot }),
      });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setStatus("idle");
  };

  const errorText = (field: ContactField) => {
    const kind = errors[field];
    return kind ? copy.errors[field][kind] : undefined;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.85, scaleY: 0.3, borderRadius: 999 }}
      animate={{ opacity: 1, scaleX: 1, scaleY: 1, borderRadius: 32 }}
      transition={{ duration: 0.6, ease: EASE_SOFT }}
      className="w-full max-w-[560px] border border-ink-100 bg-white text-left shadow-float"
    >
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_SOFT }}
            className="flex flex-col items-center gap-4 px-5 py-10 text-center lg:px-10 lg:py-14"
          >
            <motion.span
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
              className="grid size-20 place-items-center rounded-full bg-neon-400 text-3xl"
            >
              ✓
            </motion.span>
            <h3 className="font-display text-[40px] leading-none">{copy.sentTitle}</h3>
            <p className="max-w-[380px] text-ink-600">{copy.sentBody(values.name.trim())}</p>
            <Button variant="secondary" icon="↺" onClick={reset}>
              {copy.sendAnother}
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={handleSubmit}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-5 px-5 py-6 lg:p-8"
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
                  disabled={sending}
                  aria-pressed={topic === index}
                  onClick={() => setTopic(index)}
                  className={`label-mono rounded-full border px-3 py-1.5 transition-colors duration-200 ${topic === index ? "border-lavender-600 bg-lavender-100 text-lavender-600" : "border-ink-100 bg-white text-ink-600"}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <motion.div
              key={attempt}
              animate={attempt ? { x: [0, -6, 6, -6, 6, 0] } : undefined}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-5"
            >
              <FormField
                name="name"
                label={copy.name}
                placeholder={copy.namePlaceholder}
                value={values.name}
                error={errorText("name")}
                disabled={sending}
                maxLength={FORM_LIMITS.name}
                autoComplete="name"
                onChange={change}
              />
              <FormField
                name="email"
                type="email"
                label={copy.email}
                placeholder={copy.emailPlaceholder}
                value={values.email}
                error={errorText("email")}
                disabled={sending}
                maxLength={FORM_LIMITS.email}
                autoComplete="email"
                onChange={change}
              />
              <FormField
                name="message"
                multiline
                label={copy.message}
                placeholder={copy.messagePlaceholder}
                value={values.message}
                error={errorText("message")}
                disabled={sending}
                maxLength={FORM_LIMITS.message}
                onChange={change}
              />
            </motion.div>
            <input
              type="text"
              name="company_website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
              className="hidden"
            />
            <AnimatePresence>
              {status === "error" && (
                <motion.div
                  role="alert"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="flex gap-3 rounded-2xl border border-rose-600/30 bg-rose-50 px-4 py-3.5">
                    <span aria-hidden className="grid size-6 flex-none place-items-center rounded-full bg-rose-600 text-xs font-bold text-white">
                      !
                    </span>
                    <div className="text-sm">
                      <p className="font-semibold text-ink-900">{copy.errorTitle}</p>
                      <p className="text-ink-600">{copy.errorBody}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <Button type="submit" disabled={sending} className="disabled:opacity-100" icon={sending ? "" : status === "error" ? "↺" : "→"}>
              {sending && <Spinner />}
              {sending ? copy.sending : status === "error" ? copy.retry : copy.send}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
