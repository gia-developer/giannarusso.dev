import { EMAIL_PATTERN } from "../constants";
import type { ContactErrors, ContactValues } from "../types";

export const validateContact = (values: ContactValues): ContactErrors => {
  const errors: ContactErrors = {};
  if (!values.name.trim()) errors.name = "required";
  if (!values.email.trim()) errors.email = "required";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "invalid";
  if (!values.message.trim()) errors.message = "required";
  return errors;
};
