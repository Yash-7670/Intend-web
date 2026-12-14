import "server-only";
import type { CelebrationInquiry } from "@/lib/celebration-inquiry";

export interface CelebrationInquiryEmailProvider {
  send(inquiry: CelebrationInquiry): Promise<void>;
}

export class CelebrationInquiryDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CelebrationInquiryDeliveryError";
  }
}

export type CelebrationInquiryNotificationResult =
  | { status: "sent" }
  | { status: "not_configured" };

function getEmailProvider(): CelebrationInquiryEmailProvider | null {
  return null;
}

export function isCelebrationInquiryEmailConfigured() {
  return getEmailProvider() !== null;
}

export async function sendCelebrationInquiryNotification(
  inquiry: CelebrationInquiry,
): Promise<CelebrationInquiryNotificationResult> {
  const provider = getEmailProvider();
  if (!provider) return { status: "not_configured" };

  await provider.send(inquiry);
  return { status: "sent" };
}
