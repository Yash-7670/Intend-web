import {
  isValidDateOnly,
  isValidEmail,
  isValidPhoneNumber,
  normalizePhoneNumber,
} from "@/lib/inquiry-validation";

export const CORPORATE_EVENT_TYPES = [
  "Meeting or conference",
  "Incentive experience",
  "Corporate event",
  "Exhibition",
  "Summit",
  "Other",
] as const;

export type CorporateEventType = (typeof CORPORATE_EVENT_TYPES)[number];

export type CorporateInquiry = {
  companyName: string;
  contactPerson: string;
  businessEmail: string;
  phoneNumber: string;
  eventType: CorporateEventType;
  eventDestination: string;
  attendeeCount: number;
  eventDate: string;
  estimatedBudget: number;
  additionalRequirements: string;
};

export type CorporateInquiryField = keyof CorporateInquiry;

export type CorporateInquiryValidation =
  | { valid: true; value: CorporateInquiry }
  | {
      valid: false;
      fieldErrors: Partial<Record<CorporateInquiryField, string>>;
    };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateCorporateInquiry(
  input: unknown,
): CorporateInquiryValidation {
  if (!isRecord(input)) {
    return {
      valid: false,
      fieldErrors: {
        companyName: "Enter your company name.",
        contactPerson: "Enter the contact person's name.",
        businessEmail: "Enter a valid business email address.",
        phoneNumber: "Enter a valid phone number.",
        eventType: "Choose an event type.",
        eventDestination: "Enter an event destination.",
        attendeeCount: "Enter a valid attendee count.",
        eventDate: "Enter a valid tentative event date.",
        estimatedBudget: "Enter an estimated budget in rupees.",
      },
    };
  }

  const readText = (field: string) =>
    typeof input[field] === "string" ? input[field].trim() : "";

  const companyName = readText("companyName");
  const contactPerson = readText("contactPerson");
  const businessEmail = readText("businessEmail").toLowerCase();
  const phoneInput = readText("phoneNumber");
  const phoneNumber = normalizePhoneNumber(phoneInput);
  const eventTypeInput = readText("eventType");
  const eventType = CORPORATE_EVENT_TYPES.find(
    (option) => option === eventTypeInput,
  );
  const eventDestination = readText("eventDestination");
  const attendeeCountInput = readText("attendeeCount");
  const eventDate = readText("eventDate");
  const budgetInput = readText("estimatedBudget");
  const additionalRequirements = readText("additionalRequirements");
  const fieldErrors: Partial<Record<CorporateInquiryField, string>> = {};

  if (!companyName || companyName.length > 150) {
    fieldErrors.companyName = "Enter a company name (up to 150 characters).";
  }

  if (!contactPerson || contactPerson.length > 120) {
    fieldErrors.contactPerson =
      "Enter a contact person's name (up to 120 characters).";
  }

  if (!isValidEmail(businessEmail)) {
    fieldErrors.businessEmail = "Enter a valid business email address.";
  }

  if (!isValidPhoneNumber(phoneNumber)) {
    fieldErrors.phoneNumber =
      "Enter 7–15 digits, with an optional country code.";
  }

  if (!eventType) {
    fieldErrors.eventType = "Choose an event type from the list.";
  }

  if (!eventDestination || eventDestination.length > 160) {
    fieldErrors.eventDestination =
      "Enter an event destination (up to 160 characters).";
  }

  const attendeeCount = Number(attendeeCountInput);
  if (
    !/^\d{1,6}$/.test(attendeeCountInput) ||
    !Number.isSafeInteger(attendeeCount) ||
    attendeeCount < 1 ||
    attendeeCount > 100_000
  ) {
    fieldErrors.attendeeCount =
      "Enter a whole number between 1 and 100,000.";
  }

  if (!isValidDateOnly(eventDate)) {
    fieldErrors.eventDate = "Enter a valid tentative event date.";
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

  if (Object.keys(fieldErrors).length > 0 || !eventType) {
    return { valid: false, fieldErrors };
  }

  return {
    valid: true,
    value: {
      companyName,
      contactPerson,
      businessEmail,
      phoneNumber,
      eventType,
      eventDestination,
      attendeeCount,
      eventDate,
      estimatedBudget,
      additionalRequirements,
    },
  };
}
