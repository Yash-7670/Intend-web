const WHATSAPP_NUMBER_PATTERN = /^[1-9]\d{7,14}$/;

export type WhatsAppUrlResult =
  | { ok: true; url: string }
  | { ok: false; message: string };

export function createWhatsAppChatUrl(message: string): WhatsAppUrlResult {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();

  if (!number) {
    return {
      ok: false,
      message:
        "WhatsApp inquiries are not configured yet. Please try again later.",
    };
  }

  if (!WHATSAPP_NUMBER_PATTERN.test(number)) {
    return {
      ok: false,
      message:
        "The WhatsApp contact is not configured correctly. Please try again later.",
    };
  }

  return {
    ok: true,
    url: `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
  };
}
