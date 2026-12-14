import { validateCelebrationInquiry } from "@/lib/celebration-inquiry";
import {
  CelebrationInquiryDeliveryError,
  sendCelebrationInquiryNotification,
} from "@/lib/server/celebration-inquiry-email";
import {
  checkInquiryRateLimit,
  inquiryJsonResponse,
  isJsonRequest,
  isSameOriginRequest,
  readBoundedInquiryBody,
  releaseInquirySubmission,
  requestDeclaresOversizeBody,
  reserveInquirySubmission,
} from "@/lib/server/public-inquiry-guards";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return inquiryJsonResponse(
      { message: "This request could not be verified." },
      403,
    );
  }

  if (!isJsonRequest(request)) {
    return inquiryJsonResponse(
      { message: "Submit the inquiry using the provided form." },
      415,
    );
  }

  if (requestDeclaresOversizeBody(request)) {
    return inquiryJsonResponse(
      { message: "The inquiry is too large to process." },
      413,
    );
  }

  const now = Date.now();
  const retryAfter = checkInquiryRateLimit(request, "celebrations", now);
  if (retryAfter > 0) {
    return inquiryJsonResponse(
      { message: "Too many attempts. Please wait before trying again." },
      429,
      { "Retry-After": String(retryAfter) },
    );
  }

  const idempotencyKey = request.headers.get("idempotency-key")?.trim() ?? "";
  if (!/^[\da-f-]{36}$/i.test(idempotencyKey)) {
    return inquiryJsonResponse(
      { message: "Refresh the form and try submitting again." },
      400,
    );
  }

  const bodyText = await readBoundedInquiryBody(request);
  if (bodyText === null) {
    return inquiryJsonResponse(
      { message: "The inquiry is too large to process." },
      413,
    );
  }

  let body: unknown;
  try {
    body = JSON.parse(bodyText);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return inquiryJsonResponse(
        { message: "The inquiry format is invalid." },
        400,
      );
    }
    throw error;
  }

  if (!isRecord(body)) {
    return inquiryJsonResponse(
      { message: "The inquiry format is invalid." },
      400,
    );
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return inquiryJsonResponse(
      { message: "The inquiry could not be accepted." },
      400,
    );
  }

  const validation = validateCelebrationInquiry(body);
  if (!validation.valid) {
    return inquiryJsonResponse(
      {
        message: "Review the highlighted fields and try again.",
        fieldErrors: validation.fieldErrors,
      },
      422,
    );
  }

  if (!reserveInquirySubmission("celebrations", idempotencyKey, now)) {
    return inquiryJsonResponse(
      { message: "This inquiry has already been accepted." },
      409,
    );
  }

  let deliveryConfirmed = false;

  try {
    const notification = await sendCelebrationInquiryNotification(
      validation.value,
    );

    if (notification.status === "not_configured") {
      return inquiryJsonResponse(
        {
          status: "not_configured",
          message:
            "The inquiry service is not configured, so your details were not sent. Please try again later.",
        },
        503,
      );
    }

    deliveryConfirmed = true;
    return inquiryJsonResponse(
      {
        status: "sent",
        message:
          "Your celebration inquiry has been sent. Thank you — our team will be in touch.",
      },
      200,
    );
  } catch (error) {
    if (error instanceof CelebrationInquiryDeliveryError) {
      return inquiryJsonResponse(
        {
          message:
            "We could not confirm delivery. Your inquiry has not been confirmed; please try again later.",
        },
        502,
      );
    }

    throw error;
  } finally {
    if (!deliveryConfirmed) {
      releaseInquirySubmission("celebrations", idempotencyKey);
    }
  }
}
