import type { CelebrationInquiry } from "@/lib/celebration-inquiry";
import type { CorporateInquiry } from "@/lib/corporate-inquiry";

const numberFormatter = new Intl.NumberFormat("en-IN");
const budgetFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function formatEventDate(value: string) {
  return dateFormatter.format(new Date(`${value}T00:00:00Z`));
}

function formatAdditionalRequirements(value: string) {
  return value.trim() || "Not provided";
}

export function formatCorporateWhatsAppMessage(
  inquiry: CorporateInquiry,
) {
  return [
    "*NEW CORPORATE INQUIRY*",
    "",
    "INTENDINDIAEXPERIENCES",
    "",
    "━━━━━━━━━━━━━━━━",
    "",
    "*COMPANY DETAILS*",
    "",
    `Company Name: ${inquiry.companyName}`,
    `Contact Person: ${inquiry.contactPerson}`,
    `Business Email: ${inquiry.businessEmail}`,
    `Phone Number: ${inquiry.phoneNumber}`,
    "",
    "*EVENT DETAILS*",
    "",
    `Event Type: ${inquiry.eventType}`,
    `Event Destination: ${inquiry.eventDestination}`,
    `Expected Attendees: ${numberFormatter.format(inquiry.attendeeCount)}`,
    `Tentative Event Date: ${formatEventDate(inquiry.eventDate)}`,
    `Estimated Budget: ${budgetFormatter.format(inquiry.estimatedBudget)}`,
    "",
    "*ADDITIONAL REQUIREMENTS*",
    "",
    "Visitor's Message:",
    formatAdditionalRequirements(inquiry.additionalRequirements),
    "",
    "━━━━━━━━━━━━━━━━",
    "",
    "Inquiry Source: Corporate Experience Website",
  ].join("\n");
}

export function formatCelebrationWhatsAppMessage(
  inquiry: CelebrationInquiry,
) {
  return [
    "*NEW PRIVATE CELEBRATION INQUIRY*",
    "",
    "INTENDINDIAEXPERIENCES",
    "",
    "━━━━━━━━━━━━━━━━",
    "",
    "*CLIENT DETAILS*",
    "",
    `Full Name: ${inquiry.fullName}`,
    `Email Address: ${inquiry.emailAddress}`,
    `Phone Number: ${inquiry.phoneNumber}`,
    "",
    "*CELEBRATION DETAILS*",
    "",
    `Celebration Type: ${inquiry.celebrationType}`,
    `Preferred Destination: ${inquiry.preferredDestination}`,
    `Tentative Event Date: ${formatEventDate(inquiry.eventDate)}`,
    `Expected Number of Guests: ${numberFormatter.format(inquiry.guestCount)}`,
    `Estimated Budget: ${budgetFormatter.format(inquiry.estimatedBudget)}`,
    "",
    "*ADDITIONAL REQUIREMENTS*",
    "",
    "Visitor's Message:",
    formatAdditionalRequirements(inquiry.additionalRequirements),
    "",
    "━━━━━━━━━━━━━━━━",
    "",
    "Inquiry Source: Private Celebrations Website",
  ].join("\n");
}
