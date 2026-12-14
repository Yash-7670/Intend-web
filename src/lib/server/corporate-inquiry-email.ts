import "server-only";
import type { CorporateInquiry } from "@/lib/corporate-inquiry";

export interface CorporateInquiryEmailProvider {
  send(inquiry: CorporateInquiry): Promise<void>;
}

export class CorporateInquiryDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CorporateInquiryDeliveryError";
  }
}

export type CorporateInquiryNotificationResult =
  | { status: "sent" }
  | { status: "not_configured" };

function getEmailProvider(): CorporateInquiryEmailProvider | null {
  // Register a server-side provider here after its credentials and destination are configured.
  return null;
}

export function isCorporateInquiryEmailConfigured() {
  return getEmailProvider() !== null;
}

export async function sendCorporateInquiryNotification(
  inquiry: CorporateInquiry,
): Promise<CorporateInquiryNotificationResult> {
  const provider = getEmailProvider();
  if (!provider) return { status: "not_configured" };

  await provider.send(inquiry);
  return { status: "sent" };
}
