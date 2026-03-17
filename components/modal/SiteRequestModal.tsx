"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Modal } from "@/components/ui/Modal";
import { EASE } from "@/lib/motion";
import { roleOptions, powerOptions } from "@/lib/data";
import { cn } from "@/lib/utils";

interface SiteRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const inputClasses =
  "w-full bg-abyss border border-meridian rounded-xl px-4 py-3.5 text-pearl placeholder:text-cloud font-body focus:border-cyan focus:ring-1 focus:ring-cyan/20 outline-none transition-all duration-200";

const labelClasses = "font-body text-sm font-medium text-silver mb-2 block";

export function SiteRequestModal({ isOpen, onClose }: SiteRequestModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Set<string>>(new Set());
  const [shake, setShake] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Validate required fields
    const required = ["name", "company", "email"];
    const newErrors = new Set<string>();
    for (const field of required) {
      if (!data.get(field)?.toString().trim()) {
        newErrors.add(field);
      }
    }

    if (newErrors.size > 0) {
      setErrors(newErrors);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    // Log form data (no backend)
    const payload: Record<string, string> = {};
    data.forEach((val, key) => {
      payload[key] = val.toString();
    });
    console.log("Site package request:", payload);

    setSubmitted(true);
    setErrors(new Set());
  }

  function handleClose() {
    onClose();
    // Reset after close animation
    setTimeout(() => {
      setSubmitted(false);
      setErrors(new Set());
    }, 400);
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.div
            key="form"
            initial={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            <h3
              id="modal-title"
              className="font-display text-2xl font-semibold text-pearl md:text-3xl"
            >
              Request Site Package
            </h3>
            <p className="mt-2 font-body text-silver">
              Tell us what you&apos;re looking for and we&apos;ll share relevant
              site documentation and availability.
            </p>

            {errors.size > 0 && (
              <p role="alert" className="mt-4 text-sm text-signal">
                Please fill in all required fields.
              </p>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              {/* Full Name */}
              <div>
                <label htmlFor="modal-name" className={labelClasses}>
                  Full Name *
                </label>
                <input
                  id="modal-name"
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

              {/* Company */}
              <div>
                <label htmlFor="modal-company" className={labelClasses}>
                  Company / Organization *
                </label>
                <input
                  id="modal-company"
                  name="company"
                  type="text"
                  required
                  aria-invalid={errors.has("company")}
                  placeholder="Your organization"
                  className={cn(
                    inputClasses,
                    errors.has("company") && "border-signal"
                  )}
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="modal-email" className={labelClasses}>
                  Email *
                </label>
                <input
                  id="modal-email"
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

              {/* Role */}
              <div>
                <label htmlFor="modal-role" className={labelClasses}>
                  Role
                </label>
                <select
                  id="modal-role"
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

              {/* Power Requirement */}
              <div>
                <label htmlFor="modal-power" className={labelClasses}>
                  Power Requirement
                </label>
                <select
                  id="modal-power"
                  name="power"
                  className={cn(inputClasses, "appearance-none")}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select power requirement
                  </option>
                  {powerOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Target Region */}
              <div>
                <label htmlFor="modal-region" className={labelClasses}>
                  Target Region
                </label>
                <input
                  id="modal-region"
                  name="region"
                  type="text"
                  placeholder="e.g., Southeast, Texas, Midwest"
                  className={inputClasses}
                />
              </div>

              {/* Notes */}
              <div>
                <label htmlFor="modal-notes" className={labelClasses}>
                  Notes
                </label>
                <textarea
                  id="modal-notes"
                  name="notes"
                  rows={3}
                  placeholder="Any additional context"
                  className={cn(inputClasses, "resize-none")}
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                className="w-full rounded-xl bg-cyan py-3.5 font-display font-semibold text-void transition-colors duration-200 hover:bg-cyan-bright"
                animate={shake ? { x: [0, -8, 8, -4, 4, 0] } : {}}
                transition={{ duration: 0.4 }}
              >
                Submit Request
              </motion.button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            className="flex flex-col items-center py-8 text-center"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            {/* Animated checkmark */}
            <svg
              width="64"
              height="64"
              viewBox="0 0 64 64"
              fill="none"
              className="mb-6"
            >
              <motion.circle
                cx="32"
                cy="32"
                r="28"
                stroke="#22D3EE"
                strokeWidth="2"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4, ease: EASE }}
              />
              <motion.path
                d="M20 32 L28 40 L44 24"
                stroke="#22D3EE"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.3, ease: EASE, delay: 0.4 }}
              />
            </svg>

            <h4 className="font-display text-xl font-semibold text-pearl">
              Request received.
            </h4>
            <p className="mt-3 text-silver">
              We&apos;ll be in touch within one business day with relevant
              portfolio documentation.
            </p>
            <Link
              href="/portfolio"
              onClick={handleClose}
              className="mt-6 text-sm font-medium text-cyan transition-colors duration-200 hover:text-cyan-bright"
            >
              Explore the portfolio &rarr;
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  );
}
