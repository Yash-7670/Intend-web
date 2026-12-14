"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

type InquiryKind = "corporate" | "celebration";

const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email address", type: "email", autoComplete: "email" },
  { name: "organisation", label: "Organisation or family name", type: "text", autoComplete: "organization" },
];

export function InquiryForm({ kind }: { kind: InquiryKind }) {
  const [deliveryUnavailable, setDeliveryUnavailable] = useState(false);
  const contactEmail = process.env.NEXT_PUBLIC_INQUIRY_EMAIL;
  const isCorporate = kind === "corporate";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!contactEmail) {
      setDeliveryUnavailable(true);
      return;
    }

    const formData = new FormData(event.currentTarget);
    const subject = isCorporate
      ? "Corporate experience enquiry"
      : "Private celebration enquiry";
    const body = [
      `Name: ${formData.get("name") ?? ""}`,
      `Email: ${formData.get("email") ?? ""}`,
      `Organisation or family: ${formData.get("organisation") ?? ""}`,
      `Experience: ${formData.get("experience") ?? ""}`,
      `Preferred date: ${formData.get("date") ?? ""}`,
      "",
      String(formData.get("notes") ?? ""),
    ].join("\n");

    window.location.href = `mailto:${encodeURIComponent(contactEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="inquiry-form__fields">
        {fields.map((field) => (
          <label className="form-field" htmlFor={field.name} key={field.name}>
            <span>{field.label}</span>
            <input
              autoComplete={field.autoComplete}
              id={field.name}
              name={field.name}
              required={field.name !== "organisation"}
              type={field.type}
            />
          </label>
        ))}
        <label className="form-field" htmlFor="experience">
          <span>{isCorporate ? "What are you planning?" : "What are you celebrating?"}</span>
          <select defaultValue="" id="experience" name="experience" required>
            <option disabled value="">
              Choose an experience
            </option>
            {(isCorporate
              ? ["Leadership gathering", "Incentive journey", "Brand event", "Something else"]
              : ["Wedding", "Milestone celebration", "Family gathering", "Something else"]
            ).map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="form-field" htmlFor="date">
          <span>Preferred date or season</span>
          <input id="date" name="date" placeholder="A date, season or still to be decided" />
        </label>
        <label className="form-field form-field--wide" htmlFor="notes">
          <span>A little about what you have in mind</span>
          <textarea id="notes" name="notes" rows={4} />
        </label>
      </div>

      <div className="inquiry-form__submit">
        <button className="round-link round-link--button focus-ring" type="submit">
          <span>{isCorporate ? "Prepare your enquiry" : "Prepare your celebration enquiry"}</span>
          <ArrowUpRight aria-hidden="true" size={18} />
        </button>
        {contactEmail ? (
          <p>Your email application will open with your enquiry ready to review.</p>
        ) : (
          <p>
            Enquiry delivery is not configured yet. Add{" "}
            <code>NEXT_PUBLIC_INQUIRY_EMAIL</code> to enable email hand-off.
          </p>
        )}
        {deliveryUnavailable && (
          <p className="form-notice" role="status">
            No enquiry destination is configured, so your details were not sent.
          </p>
        )}
      </div>
    </form>
  );
}
