"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  getPackage,
  packageGroups,
  packageLabel,
  packages,
  services,
  site,
} from "@/lib/site";

type Fields = {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  packageId: string;
  budget: string;
  details: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = {
  name: "",
  company: "",
  phone: "",
  email: "",
  service: "",
  packageId: "",
  budget: "",
  details: "",
};

export function InquiryForm() {
  const params = useSearchParams();
  const packageFromQuery = params.get("package") ?? "";
  const serviceFromQuery = params.get("service") ?? "";
  const validPackage = getPackage(packageFromQuery)?.id ?? "";
  const validService = services.some((item) => item.id === serviceFromQuery)
    ? serviceFromQuery
    : "";

  const [values, setValues] = useState<Fields>({
    ...empty,
    packageId: validPackage,
    service: validService,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "opened" | "blocked">("idle");
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setValues((current) => ({
      ...current,
      packageId: validPackage || current.packageId,
      service: validService || current.service,
    }));
  }, [validPackage, validService]);

  const whatsappHref = useMemo(() => {
    if (!draft) return site.whatsapp;
    return `${site.whatsapp}?text=${encodeURIComponent(draft)}`;
  }, [draft]);

  function update(key: keyof Fields, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setStatus("idle");
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validate(fields: Fields): Errors {
    const next: Errors = {};
    if (fields.name.trim().length < 2) next.name = "Enter your name.";
    const digits = fields.phone.replace(/\D/g, "");
    if (digits.length < 8) next.phone = "Enter a phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!fields.service) next.service = "Select a service.";
    if (fields.details.trim().length < 10) {
      next.details = "Tell us a little about the project.";
    }
    return next;
  }

  function buildMessage(fields: Fields) {
    const selected = getPackage(fields.packageId);
    const service = services.find((item) => item.id === fields.service);
    const details = fields.details.trim().slice(0, 1500);
    return [
      "PLUS PRODUCTION — Project inquiry",
      "",
      `Name: ${fields.name.trim()}`,
      `Company: ${fields.company.trim() || "—"}`,
      `Phone: ${fields.phone.trim()}`,
      `Email: ${fields.email.trim()}`,
      `Service: ${service?.title ?? fields.service}`,
      `Package: ${selected ? packageLabel(selected) : "Not decided yet"}`,
      `Budget: ${fields.budget.trim() || "—"}`,
      `Details: ${details}`,
    ].join("\n");
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const first = Object.keys(nextErrors)[0];
    if (first) {
      const node = document.getElementById(first);
      node?.focus();
      setStatus("idle");
      return;
    }

    const message = buildMessage(values);
    setDraft(message);
    const href = `${site.whatsapp}?text=${encodeURIComponent(message)}`;
    const opened = window.open(href, "_blank", "noopener,noreferrer");
    setStatus(opened ? "opened" : "blocked");
    setCopied(false);
  }

  async function copyDraft() {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form className="inquiry" id="inquiry" noValidate onSubmit={onSubmit}>
      <div className="form-grid">
        <Field
          id="name"
          label="Full name"
          value={values.name}
          error={errors.name}
          autoComplete="name"
          onChange={(value) => update("name", value)}
          required
        />
        <Field
          id="company"
          label="Company"
          value={values.company}
          autoComplete="organization"
          onChange={(value) => update("company", value)}
        />
        <Field
          id="phone"
          label="Phone"
          type="tel"
          value={values.phone}
          error={errors.phone}
          autoComplete="tel"
          onChange={(value) => update("phone", value)}
          required
        />
        <Field
          id="email"
          label="Email"
          type="email"
          value={values.email}
          error={errors.email}
          autoComplete="email"
          onChange={(value) => update("email", value)}
          required
        />
        <label className="field">
          <span>Service required</span>
          <select
            id="service"
            value={values.service}
            aria-invalid={Boolean(errors.service)}
            onChange={(event) => update("service", event.target.value)}
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.title}
              </option>
            ))}
          </select>
          {errors.service ? <small id="service-error">{errors.service}</small> : null}
        </label>
        <label className="field">
          <span>Preferred package</span>
          <select
            id="packageId"
            value={values.packageId}
            onChange={(event) => update("packageId", event.target.value)}
          >
            <option value="">Not decided yet</option>
            {packageGroups.map((group) => (
              <optgroup key={group.id} label={`${group.title} packages`}>
                {packages
                  .filter((item) => item.group === group.id)
                  .map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} — ETB {formatInline(item.price)}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </label>
        <label className="field field-wide">
          <span>Project budget</span>
          <input
            id="budget"
            value={values.budget}
            placeholder="ETB"
            onChange={(event) => update("budget", event.target.value)}
          />
        </label>
        <label className="field field-wide">
          <span>Project description</span>
          <textarea
            id="details"
            rows={6}
            value={values.details}
            aria-invalid={Boolean(errors.details)}
            onChange={(event) => update("details", event.target.value)}
          />
          {errors.details ? <small id="details-error">{errors.details}</small> : null}
        </label>
      </div>

      <p className="form-note">
        Sending opens WhatsApp with your details addressed to {site.phoneDisplay}.
        PLUS PRODUCTION receives the inquiry when you send that message.
      </p>

      <button type="submit" className="btn btn-primary">
        Send inquiry
      </button>

      {status !== "idle" ? (
        <div className="form-status" role="status">
          <p>
            {status === "opened"
              ? "WhatsApp is open with your inquiry. Send the message to deliver it."
              : "The WhatsApp window was blocked. Use the link below to send the same inquiry."}
          </p>
          <p className="form-status-actions">
            <a href={whatsappHref} target="_blank" rel="noreferrer">
              Open WhatsApp
            </a>
            <button type="button" onClick={copyDraft}>
              {copied ? "Copied" : "Copy inquiry"}
            </button>
          </p>
        </div>
      ) : null}
    </form>
  );
}

function formatInline(amount: number) {
  return new Intl.NumberFormat("en-US").format(amount);
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="field" htmlFor={id}>
      <span>
        {label}
        {required ? <i aria-hidden="true"> *</i> : null}
      </span>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? <small id={`${id}-error`}>{error}</small> : null}
    </label>
  );
}
