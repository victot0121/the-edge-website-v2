import { isValidPhoneNumber as isValidPhoneNumberLib } from "react-phone-number-input";

export interface SignupFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

const NAME_PATTERN = /^[\p{L}\p{M}]+(?:[ '\u2019-][\p{L}\p{M}]+)*$/u;
const EMAIL_LOCAL_PART_PATTERN =
  /^[A-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i;
const EMAIL_DOMAIN_LABEL_PATTERN =
  /^[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?$/i;
const PASSWORD_PATTERN = /^(?=.*\p{L})(?=.*\d).+$/u;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MAX_PASSWORD_LENGTH = 128;

function hasControlCharacters(value: string): boolean {
  return [...value].some((character) => {
    const codePoint = character.codePointAt(0) ?? 0;
    return codePoint <= 0x1f || codePoint === 0x7f;
  });
}

export function isValidEmailAddress(value: string): boolean {
  const email = value.trim();
  if (email.length > MAX_EMAIL_LENGTH) {
    return false;
  }

  const atIndex = email.indexOf("@");
  if (atIndex <= 0 || atIndex !== email.lastIndexOf("@")) {
    return false;
  }

  const localPart = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1);
  if (localPart.length > 64 || !EMAIL_LOCAL_PART_PATTERN.test(localPart)) {
    return false;
  }

  const labels = domain.split(".");
  if (
    labels.length < 2 ||
    labels.some(
      (label) =>
        label.length > 63 || !EMAIL_DOMAIN_LABEL_PATTERN.test(label),
    )
  ) {
    return false;
  }

  const topLevelDomain = labels[labels.length - 1];
  return /^[A-Z]{2,}$/i.test(topLevelDomain) || /^xn--[A-Z0-9-]+$/i.test(topLevelDomain);
}

export function isValidName(value: string): boolean {
  const name = value.trim().normalize("NFC");
  return (
    [...name].length > 0 &&
    [...name].length <= MAX_NAME_LENGTH &&
    NAME_PATTERN.test(name)
  );
}

export function isValidFullName(value: string): boolean {
  const name = value.trim().normalize("NFC");
  return (
    [...name].length > 0 &&
    [...name].length <= MAX_NAME_LENGTH * 2 &&
    NAME_PATTERN.test(name)
  );
}

export function isValidPhoneNumber(value: string): boolean {
  return Boolean(value && isValidPhoneNumberLib(value));
}

export function isValidPassword(value: string): boolean {
  const length = [...value].length;
  return (
    length >= 8 &&
    length <= MAX_PASSWORD_LENGTH &&
    PASSWORD_PATTERN.test(value) &&
    !hasControlCharacters(value)
  );
}

export function validateSignupForm(
  formData: SignupFormData,
  agreeToTerms: boolean,
): string | null {
  const firstName = formData.firstName.trim().normalize("NFC");
  const lastName = formData.lastName.trim().normalize("NFC");
  const email = formData.email.trim();

  if (!firstName || !lastName) {
    return "Enter both your first and last name.";
  }

  if (
    [...firstName].length > MAX_NAME_LENGTH ||
    [...lastName].length > MAX_NAME_LENGTH
  ) {
    return "First and last names must be 100 characters or fewer.";
  }

  if (!NAME_PATTERN.test(firstName) || !NAME_PATTERN.test(lastName)) {
    return "Enter a valid first and last name using letters only.";
  }

  if (!isValidEmailAddress(email)) {
    return "Enter a valid email address.";
  }

  if (!isValidPhoneNumber(formData.phone)) {
    return "Enter a complete, valid phone number including its country code.";
  }

  if (!isValidPassword(formData.password)) {
    return "Your password must be 8–128 characters, include a letter and a number, and contain no control characters.";
  }

  if (formData.password !== formData.confirmPassword) {
    return "The passwords do not match.";
  }

  if (!agreeToTerms) {
    return "Please agree to the Terms of Service and Privacy Policy.";
  }

  return null;
}
