"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useModal } from "@/components/layout/ModalProvider";
import { roleOptions } from "@/lib/data";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";

const inputClasses =
  "w-full bg-depths border border-meridian rounded-xl px-4 py-3.5 text-pearl placeholder:text-cloud font-body focus:border-cyan focus:ring-1 focus:ring-cyan/20 outline-none transition-all duration-200";

const labelClasses = "font-body text-sm font-medium text-silver mb-2 block";

export function ConnectForm() {
  const { openSiteRequest } = useModal();
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Set<string>>(new Set());

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const required = ["name", "organization", "email"];
    const newErrors = new Set<string>();
    for (const field of required) {
      if (!data.get(field)?.toString().trim()) {
        newErrors.add(field);
      }
    }

    if (newErrors.size > 0) {
      setErrors(newErrors);
      return;
    }

    const payload: Record<string, string> = {};
    data.forEach((val, key) => {
      payload[key] = val.toString();
    });
    console.log("Contact form submission:", payload);
    setSubmitted(true);
    setErrors(new Set());
  }

  return (
    <section className="bg-void py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          {/* Left: Form */}
          <ScrollReveal>
            {!submitted ? (
              <>
              {errors.size > 0 && (
                <p role="alert" className="mb-4 text-sm text-signal">
                  Please fill in all required fields.
                </p>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label htmlFor="contact-name" className={labelClasses}>
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    aria-invalid={errors.has("name")}
                    placeholder="Your full name"
                    className={cn(
                      inputClasses,
                      errors.has("name") && "border-signal"
                    )}
                  />
                </div>

                <div>
                  <label htmlFor="contact-org" className={labelClasses}>
                    Organization *
                  </label>
                  <input
                    id="contact-org"
                    name="organization"
                    type="text"
                    required
                    aria-invalid={errors.has("organization")}
                    placeholder="Your organization"
                    className={cn(
                      inputClasses,
                      errors.has("organization") && "border-signal"
                    )}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className={labelClasses}>
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    aria-invalid={errors.has("email")}
                    placeholder="you@company.com"
                    className={cn(
                      inputClasses,
                      errors.has("email") && "border-signal"
                    )}
                  />
                </div>

                <div>
                  <label htmlFor="contact-role" className={labelClasses}>
                    Role
                  </label>
                  <select
                    id="contact-role"
                    name="role"
                    className={cn(inputClasses, "appearance-none")}
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select your role
                    </option>
                    {roleOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className={labelClasses}>
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="How can we help?"
                    className={cn(inputClasses, "resize-none")}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-cyan py-3.5 font-display font-semibold text-void transition-colors duration-200 hover:bg-cyan-bright"
                >
                  Send Message
                </button>
              </form>
              </>
            ) : (
              <motion.div
                className="flex flex-col items-center py-12 text-center"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <svg
                  width="56"
                  height="56"
                  viewBox="0 0 64 64"
                  fill="none"
                  className="mb-4"
                >
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    stroke="#22D3EE"
                    strokeWidth="2"
                  />
                  <path
                    d="M20 32 L28 40 L44 24"
                    stroke="#22D3EE"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <h3 className="font-display text-xl font-semibold text-pearl">
                  Message sent.
                </h3>
                <p className="mt-2 text-silver">
                  We&apos;ll be in touch within one business day.
                </p>
              </motion.div>
            )}
          </ScrollReveal>

          {/* Right: Contact info */}
          <ScrollReveal delay={0.2}>
            <div className="space-y-10">
              <div>
                <h3 className="font-display text-lg font-semibold text-pearl">
                  Direct Contact
                </h3>
                <a
                  href="mailto:info@nexphasellc.com"
                  className="mt-2 inline-block font-mono text-sm text-cyan transition-colors duration-200 hover:text-cyan-bright hover:underline"
                >
                  info@nexphasellc.com
                </a>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-pearl">
                  Looking for site documentation?
                </h3>
                <p className="mt-2 font-body text-silver">
                  Request our standardized site packages with power, zoning,
                  environmental, and infrastructure details.
                </p>
                <button
                  onClick={openSiteRequest}
                  className="mt-3 text-sm font-medium text-cyan transition-colors duration-200 hover:text-cyan-bright"
                >
                  Request Site Package &rarr;
                </button>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-pearl">
                  Response Time
                </h3>
                <p className="mt-2 font-body text-silver">
                  We respond within one business day.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
