import {
  isValidDateOnly,
  isValidEmail,
  isValidPhoneNumber,
  normalizePhoneNumber,
} from "@/lib/inquiry-validation";

export const CELEBRATION_TYPES = [
  "Wedding",
  "Destination wedding",
  "Private celebration",
  "Grand birthday",
  "Other",
] as const;

export type CelebrationType = (typeof CELEBRATION_TYPES)[number];

export type CelebrationInquiry = {
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
  celebrationType: CelebrationType;
  preferredDestination: string;
  eventDate: string;
  guestCount: number;
  estimatedBudget: number;
  additionalRequirements: string;
};

export type CelebrationInquiryField = keyof CelebrationInquiry;

export type CelebrationInquiryValidation =
  | { valid: true; value: CelebrationInquiry }
  | {
      valid: false;
      fieldErrors: Partial<Record<CelebrationInquiryField, string>>;
    };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateCelebrationInquiry(
  input: unknown,
): CelebrationInquiryValidation {
  if (!isRecord(input)) {
    return {
      valid: false,
      fieldErrors: {
        fullName: "Enter your full name.",
        emailAddress: "Enter a valid email address.",
        phoneNumber: "Enter a valid phone number.",
        celebrationType: "Choose a celebration type.",
        preferredDestination: "Enter a preferred destination.",
        eventDate: "Enter a valid tentative event date.",
        guestCount: "Enter a valid number of guests.",
        estimatedBudget: "Enter an estimated budget in rupees.",
      },
    };
  }

  const readText = (field: string) =>
    typeof input[field] === "string" ? input[field].trim() : "";

  const fullName = readText("fullName");
  const emailAddress = readText("emailAddress").toLowerCase();
  const phoneNumber = normalizePhoneNumber(readText("phoneNumber"));
  const celebrationTypeInput = readText("celebrationType");
  const celebrationType = CELEBRATION_TYPES.find(
    (option) => option === celebrationTypeInput,
  );
  const preferredDestination = readText("preferredDestination");
  const eventDate = readText("eventDate");
  const guestCountInput = readText("guestCount");
  const budgetInput = readText("estimatedBudget");
  const additionalRequirements = readText("additionalRequirements");
  const fieldErrors: Partial<Record<CelebrationInquiryField, string>> = {};

  if (!fullName || fullName.length > 120) {
    fieldErrors.fullName = "Enter your full name (up to 120 characters).";
  }

  if (!isValidEmail(emailAddress)) {
    fieldErrors.emailAddress = "Enter a valid email address.";
  }

  if (!isValidPhoneNumber(phoneNumber)) {
    fieldErrors.phoneNumber =
      "Enter 7–15 digits, with an optional country code.";
  }

  if (!celebrationType) {
    fieldErrors.celebrationType = "Choose a celebration type from the list.";
  }

  if (!preferredDestination || preferredDestination.length > 160) {
    fieldErrors.preferredDestination =
      "Enter a preferred destination (up to 160 characters).";
  }

  if (!isValidDateOnly(eventDate)) {
    fieldErrors.eventDate = "Enter a valid tentative event date.";
  }

  const guestCount = Number(guestCountInput);
  if (
    !/^\d{1,6}$/.test(guestCountInput) ||
    !Number.isSafeInteger(guestCount) ||
    guestCount < 1 ||
    guestCount > 100_000
  ) {
    fieldErrors.guestCount = "Enter a whole number between 1 and 100,000.";
  }

  const estimatedBudget = Number(budgetInput);
  if (
    !/^\d{1,13}$/.test(budgetInput) ||
    !Number.isSafeInteger(estimatedBudget) ||
    estimatedBudget < 1 ||
    estimatedBudget > 1_000_000_000_000
  ) {
    fieldErrors.estimatedBudget =
      "Enter a whole-number budget in rupees, greater than zero.";
  }

  if (additionalRequirements.length > 2_000) {
    fieldErrors.additionalRequirements =
      "Keep additional requirements under 2,000 characters.";
  }

  if (Object.keys(fieldErrors).length > 0 || !celebrationType) {
    return { valid: false, fieldErrors };
  }

  return {
    valid: true,
    value: {
      fullName,
      emailAddress,
      phoneNumber,
      celebrationType,
      preferredDestination,
      eventDate,
      guestCount,
      estimatedBudget,
      additionalRequirements,
    },
  };
}
