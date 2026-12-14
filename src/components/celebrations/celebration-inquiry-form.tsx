"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  CELEBRATION_TYPES,
  type CelebrationInquiryField,
  validateCelebrationInquiry,
} from "@/lib/celebration-inquiry";
import { createWhatsAppChatUrl } from "@/lib/whatsapp";
import { formatCelebrationWhatsAppMessage } from "@/lib/whatsapp-message";
import styles from "./celebration-inquiry.module.css";

type FieldErrors = Partial<Record<CelebrationInquiryField, string>>;
type FormNotice = {
  message: string;
  fieldErrors?: FieldErrors;
};

type FieldProps = {
  children: ReactNode;
  error?: string;
  id: string;
  label: string;
  optional?: boolean;
  wide?: boolean;
};

function Field({
  children,
  error,
  id,
  label,
  optional = false,
  wide = false,
}: FieldProps) {
  return (
    <div className={`${styles.field}${wide ? ` ${styles.fieldWide}` : ""}`}>
      <label className={styles.label} htmlFor={id}>
        <span>{label}</span>
        {optional ? (
          <span className={styles.optional}>Optional</span>
        ) : (
          <span aria-hidden="true" className={styles.required}>
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <span className={styles.fieldError} id={`${id}-error`}>
          {error}
        </span>
      )}
    </div>
  );
}

export function CelebrationInquiryForm() {
  const [notice, setNotice] = useState<FormNotice | null>(null);
  const submissionInProgress = useRef(false);
  const fieldErrors = notice?.fieldErrors;

  function getError(field: CelebrationInquiryField) {
    return fieldErrors?.[field];
  }

  function getDescribedBy(field: CelebrationInquiryField, id: string) {
    return getError(field) ? `${id}-error` : undefined;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionInProgress.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      fullName: String(formData.get("fullName") ?? ""),
      emailAddress: String(formData.get("emailAddress") ?? ""),
      phoneNumber: String(formData.get("phoneNumber") ?? ""),
      celebrationType: String(formData.get("celebrationType") ?? ""),
      preferredDestination: String(
        formData.get("preferredDestination") ?? "",
      ),
      eventDate: String(formData.get("eventDate") ?? ""),
      guestCount: String(formData.get("guestCount") ?? ""),
      estimatedBudget: String(formData.get("estimatedBudget") ?? ""),
      additionalRequirements: String(
        formData.get("additionalRequirements") ?? "",
      ),
      website: String(formData.get("website") ?? ""),
    };

    const validation = validateCelebrationInquiry(payload);
    if (!validation.valid) {
      setNotice({
        message: "Review the highlighted fields and try again.",
        fieldErrors: validation.fieldErrors,
      });
      return;
    }

    const whatsapp = createWhatsAppChatUrl(
      formatCelebrationWhatsAppMessage(validation.value),
    );
    if (!whatsapp.ok) {
      setNotice({ message: whatsapp.message });
      return;
    }

    submissionInProgress.current = true;
    window.location.href = whatsapp.url;
  }

  function clearNotice() {
    if (submissionInProgress.current) return;
    setNotice(null);
  }

  return (
    <form
      className={styles.form}
      noValidate
      onChange={clearNotice}
      onSubmit={handleSubmit}
    >
      <fieldset className={styles.fields}>
        <legend className={styles.visuallyHidden}>
          Private celebration inquiry details
        </legend>

        <Field error={getError("fullName")} id="fullName" label="Full Name">
          <input
            aria-describedby={getDescribedBy("fullName", "fullName")}
            aria-invalid={Boolean(getError("fullName"))}
            autoComplete="name"
            id="fullName"
            maxLength={120}
            name="fullName"
            required
            type="text"
          />
        </Field>

        <Field
          error={getError("emailAddress")}
          id="emailAddress"
          label="Email Address"
        >
          <input
            aria-describedby={getDescribedBy("emailAddress", "emailAddress")}
            aria-invalid={Boolean(getError("emailAddress"))}
            autoComplete="email"
            id="emailAddress"
            maxLength={254}
            name="emailAddress"
            required
            type="email"
          />
        </Field>

        <Field
          error={getError("phoneNumber")}
          id="phoneNumber"
          label="Phone Number"
        >
          <input
            aria-describedby={getDescribedBy("phoneNumber", "phoneNumber")}
            aria-invalid={Boolean(getError("phoneNumber"))}
            autoComplete="tel"
            id="phoneNumber"
            maxLength={24}
            name="phoneNumber"
            placeholder="+91 98765 43210"
            required
            type="tel"
          />
        </Field>

        <Field
          error={getError("celebrationType")}
          id="celebrationType"
          label="Celebration Type"
        >
          <select
            aria-describedby={getDescribedBy(
              "celebrationType",
              "celebrationType",
            )}
            aria-invalid={Boolean(getError("celebrationType"))}
            defaultValue=""
            id="celebrationType"
            name="celebrationType"
            required
          >
            <option disabled value="">
              Select an occasion
            </option>
            {CELEBRATION_TYPES.map((celebrationType) => (
              <option key={celebrationType} value={celebrationType}>
                {celebrationType}
              </option>
            ))}
          </select>
        </Field>

        <Field
          error={getError("preferredDestination")}
          id="preferredDestination"
          label="Preferred Destination"
        >
          <input
            aria-describedby={getDescribedBy(
              "preferredDestination",
              "preferredDestination",
            )}
            aria-invalid={Boolean(getError("preferredDestination"))}
            id="preferredDestination"
            maxLength={160}
            name="preferredDestination"
            placeholder="City, country or region"
            required
            type="text"
          />
        </Field>

        <Field
          error={getError("eventDate")}
          id="eventDate"
          label="Tentative Event Date"
        >
          <input
            aria-describedby={getDescribedBy("eventDate", "eventDate")}
            aria-invalid={Boolean(getError("eventDate"))}
            id="eventDate"
            name="eventDate"
            required
            type="date"
          />
        </Field>

        <Field
          error={getError("guestCount")}
          id="guestCount"
          label="Number of Guests"
        >
          <input
            aria-describedby={getDescribedBy("guestCount", "guestCount")}
            aria-invalid={Boolean(getError("guestCount"))}
            id="guestCount"
            max="100000"
            min="1"
            name="guestCount"
            required
            step="1"
            type="number"
          />
        </Field>

        <Field
          error={getError("estimatedBudget")}
          id="estimatedBudget"
          label="Estimated Budget (₹)"
        >
          <input
            aria-describedby={getDescribedBy(
              "estimatedBudget",
              "estimatedBudget",
            )}
            aria-invalid={Boolean(getError("estimatedBudget"))}
            id="estimatedBudget"
            inputMode="numeric"
            min="1"
            name="estimatedBudget"
            placeholder="In Indian rupees"
            required
            step="1"
            type="number"
          />
        </Field>

        <Field
          error={getError("additionalRequirements")}
          id="additionalRequirements"
          label="Additional Requirements"
          optional
          wide
        >
          <textarea
            aria-describedby={getDescribedBy(
              "additionalRequirements",
              "additionalRequirements",
            )}
            aria-invalid={Boolean(getError("additionalRequirements"))}
            id="additionalRequirements"
            maxLength={2000}
            name="additionalRequirements"
            placeholder="Share anything else you would like us to know."
            rows={4}
          />
        </Field>
      </fieldset>

      <div aria-hidden="true" className={styles.honeypot}>
        <label htmlFor="website">Website</label>
        <input
          autoComplete="off"
          id="website"
          name="website"
          tabIndex={-1}
          type="text"
        />
      </div>

      {notice && (
        <p
          aria-live="assertive"
          className={styles.errorNotice}
          role="alert"
        >
          {notice.message}
        </p>
      )}

      <div className={styles.formActions}>
        <button
          className={styles.submitButton}
          type="submit"
        >
          <span>Share your vision</span>
          <ArrowUpRight aria-hidden="true" size={18} />
        </button>
        <p className={styles.formFootnote}>
          Fields marked <span aria-hidden="true">*</span> are required.
        </p>
      </div>
    </form>
  );
}
