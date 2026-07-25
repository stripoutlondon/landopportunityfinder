"use client";

import { FormEvent, useState } from "react";

type FieldErrors = Record<string, string[] | undefined>;

export default function PilotRequestForm() {
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");
    setFieldErrors({});

    const form = new FormData(event.currentTarget);
    const payload = {
      name: form.get("name"),
      email: form.get("email"),
      company: form.get("company"),
      role: form.get("role"),
      teamSize: form.get("teamSize"),
      acquisitionFocus: form.get("acquisitionFocus"),
      targetAreas: form.get("targetAreas"),
      monthlyReviews: form.get("monthlyReviews"),
      objective: form.get("objective"),
      consent: form.get("consent") === "on",
      website: form.get("website"),
    };

    try {
      const response = await fetch("/api/pilot-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json() as {
        error?: string;
        fields?: FieldErrors;
        message?: string;
      };

      if (!response.ok) {
        setState("error");
        setMessage(result.error ?? "Your application could not be sent.");
        setFieldErrors(result.fields ?? {});
        return;
      }

      setState("success");
      setMessage(result.message ?? "Your application has been received.");
      event.currentTarget.reset();
    } catch {
      setState("error");
      setMessage("Your application could not be sent. Check your connection and try again.");
    }
  }

  if (state === "success") {
    return <div className="pilot-success" role="status">
      <span>Application received</span>
      <h2>We will review your acquisition goals next.</h2>
      <p>{message} Suitable teams will be invited to a 30-minute qualification call before the pilot starts.</p>
    </div>;
  }

  return <form className="pilot-form" onSubmit={submit} noValidate>
    <div className="form-grid">
      <Field label="Your name" name="name" error={fieldErrors.name?.[0]}>
        <input id="name" name="name" autoComplete="name" required />
      </Field>
      <Field label="Work email" name="email" error={fieldErrors.email?.[0]}>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </Field>
      <Field label="Company" name="company" error={fieldErrors.company?.[0]}>
        <input id="company" name="company" autoComplete="organization" required />
      </Field>
      <Field label="Role" name="role" error={fieldErrors.role?.[0]}>
        <input id="role" name="role" autoComplete="organization-title" required />
      </Field>
      <Field label="Acquisition team" name="teamSize" error={fieldErrors.teamSize?.[0]}>
        <select id="teamSize" name="teamSize" required defaultValue="">
          <option value="" disabled>Select team size</option>
          <option value="1">Just me</option>
          <option value="2-5">2–5 people</option>
          <option value="6-20">6–20 people</option>
          <option value="21+">21+ people</option>
        </select>
      </Field>
      <Field label="Primary focus" name="acquisitionFocus" error={fieldErrors.acquisitionFocus?.[0]}>
        <select id="acquisitionFocus" name="acquisitionFocus" required defaultValue="">
          <option value="" disabled>Select acquisition focus</option>
          <option value="residential-development">Residential development</option>
          <option value="commercial-property">Commercial property</option>
          <option value="strategic-land">Strategic land</option>
          <option value="mixed-portfolio">Mixed portfolio</option>
          <option value="professional-advisory">Professional advisory</option>
        </select>
      </Field>
      <Field label="Target areas" name="targetAreas" error={fieldErrors.targetAreas?.[0]} wide>
        <input id="targetAreas" name="targetAreas" placeholder="For example: Hertsmere, Watford and Barnet" required />
      </Field>
      <Field label="Opportunities reviewed each month" name="monthlyReviews" error={fieldErrors.monthlyReviews?.[0]} wide>
        <select id="monthlyReviews" name="monthlyReviews" required defaultValue="">
          <option value="" disabled>Select current volume</option>
          <option value="1-5">1–5</option>
          <option value="6-20">6–20</option>
          <option value="21-50">21–50</option>
          <option value="51+">51+</option>
        </select>
      </Field>
      <Field label="What would make the pilot valuable?" name="objective" error={fieldErrors.objective?.[0]} wide>
        <textarea id="objective" name="objective" rows={5} placeholder="Describe the sites, ownership situations or planning signals you want to identify." required />
      </Field>
    </div>
    <div className="form-honeypot" aria-hidden="true">
      <label htmlFor="website">Website</label>
      <input id="website" name="website" tabIndex={-1} autoComplete="off" />
    </div>
    <label className="consent-row">
      <input name="consent" type="checkbox" required />
      <span>I agree that Land Opportunity Finder may contact me about this pilot application.</span>
    </label>
    {fieldErrors.consent?.[0] && <p className="field-error">{fieldErrors.consent[0]}</p>}
    {state === "error" && <p className="form-error" role="alert">{message}</p>}
    <button className="primary-button" disabled={state === "submitting"} type="submit">
      {state === "submitting" ? "Sending application…" : "Apply for a founding pilot"}
    </button>
    <p className="form-note">Submitting an application does not create a contract or payment obligation.</p>
  </form>;
}

function Field({
  label,
  name,
  error,
  wide = false,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return <label className={wide ? "form-field wide" : "form-field"} htmlFor={name}>
    <span>{label}</span>
    {children}
    {error && <small className="field-error">{error}</small>}
  </label>;
}
