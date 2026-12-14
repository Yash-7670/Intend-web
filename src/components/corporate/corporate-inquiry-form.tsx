"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  CORPORATE_EVENT_TYPES,
  type CorporateInquiryField,
  validateCorporateInquiry,
} from "@/lib/corporate-inquiry";
import { createWhatsAppChatUrl } from "@/lib/whatsapp";
import { formatCorporateWhatsAppMessage } from "@/lib/whatsapp-message";
import styles from "./corporate-inquiry.module.css";

type FieldErrors = Partial<Record<CorporateInquiryField, string>>;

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

export function CorporateInquiryForm() {
  const [notice, setNotice] = useState<FormNotice | null>(null);
  const submissionInProgress = useRef(false);
  const fieldErrors = notice?.fieldErrors;

  function getError(field: CorporateInquiryField) {
    return fieldErrors?.[field];
  }

  function getDescribedBy(field: CorporateInquiryField, id: string) {
    return getError(field) ? `${id}-error` : undefined;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionInProgress.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      companyName: String(formData.get("companyName") ?? ""),
      contactPerson: String(formData.get("contactPerson") ?? ""),
      businessEmail: String(formData.get("businessEmail") ?? ""),
      phoneNumber: String(formData.get("phoneNumber") ?? ""),
      eventType: String(formData.get("eventType") ?? ""),
      eventDestination: String(formData.get("eventDestination") ?? ""),
      attendeeCount: String(formData.get("attendeeCount") ?? ""),
      eventDate: String(formData.get("eventDate") ?? ""),
      estimatedBudget: String(formData.get("estimatedBudget") ?? ""),
      additionalRequirements: String(
        formData.get("additionalRequirements") ?? "",
      ),
      website: String(formData.get("website") ?? ""),
    };

    const validation = validateCorporateInquiry(payload);
    if (!validation.valid) {
      setNotice({
        message: "Review the highlighted fields and try again.",
        fieldErrors: validation.fieldErrors,
      });
      return;
    }

    const whatsapp = createWhatsAppChatUrl(
      formatCorporateWhatsAppMessage(validation.value),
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
          Corporate inquiry details
        </legend>

        <Field error={getError("companyName")} id="companyName" label="Company Name">
          <input
            aria-describedby={getDescribedBy("companyName", "companyName")}
            aria-invalid={Boolean(getError("companyName"))}
            autoComplete="organization"
            id="companyName"
            maxLength={150}
            name="companyName"
            required
            type="text"
          />
        </Field>

        <Field
          error={getError("contactPerson")}
          id="contactPerson"
          label="Contact Person"
        >
          <input
            aria-describedby={getDescribedBy("contactPerson", "contactPerson")}
            aria-invalid={Boolean(getError("contactPerson"))}
            autoComplete="name"
            id="contactPerson"
            maxLength={120}
            name="contactPerson"
            required
            type="text"
          />
        </Field>

        <Field
          error={getError("businessEmail")}
          id="businessEmail"
          label="Business Email"
        >
          <input
            aria-describedby={getDescribedBy("businessEmail", "businessEmail")}
            aria-invalid={Boolean(getError("businessEmail"))}
            autoComplete="email"
            id="businessEmail"
            maxLength={254}
            name="businessEmail"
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

        <Field error={getError("eventType")} id="eventType" label="Event Type">
          <select
            aria-describedby={getDescribedBy("eventType", "eventType")}
            aria-invalid={Boolean(getError("eventType"))}
            defaultValue=""
            id="eventType"
            name="eventType"
            required
          >
            <option disabled value="">
              Select an event type
            </option>
            {CORPORATE_EVENT_TYPES.map((eventType) => (
              <option key={eventType} value={eventType}>
                {eventType}
              </option>
            ))}
          </select>
        </Field>

        <Field
          error={getError("eventDestination")}
          id="eventDestination"
          label="Event Destination"
        >
          <input
            aria-describedby={getDescribedBy(
              "eventDestination",
              "eventDestination",
            )}
            aria-invalid={Boolean(getError("eventDestination"))}
            id="eventDestination"
            maxLength={160}
            name="eventDestination"
            placeholder="City, country or region"
            required
            type="text"
          />
        </Field>

        <Field
          error={getError("attendeeCount")}
          id="attendeeCount"
          label="Expected Number of Attendees"
        >
          <input
            aria-describedby={getDescribedBy("attendeeCount", "attendeeCount")}
            aria-invalid={Boolean(getError("attendeeCount"))}
            id="attendeeCount"
            max="100000"
            min="1"
            name="attendeeCount"
            required
            step="1"
            type="number"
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
