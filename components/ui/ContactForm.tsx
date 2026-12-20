"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { contactSchema, type ContactFormData } from "@/lib/validations/contact";
import { cn } from "@/lib/utils";

interface ContactApiResponse {
  success?: boolean;
  message?: string;
}

export function ContactForm() {
  const [submitState, setSubmitState] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      nickname: "",
      fullName: "",
      email: "",
      subject: "",
      message: "",
      honeypot: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitState("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = (await response.json()) as ContactApiResponse;

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to send message.");
      }

      setSubmitState("success");
      reset();
    } catch (error: unknown) {
      setSubmitState("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  const inputBaseClass =
    "w-full min-h-11 rounded-[4px] border-[1.5px] bg-bg-paper px-3.5 py-2.5 font-sans text-base text-ink-primary placeholder:text-ink-secondary/75 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-border-crisp md:text-sm";

  return (
    <div className="w-full overflow-hidden rounded-[2px] border-[1.5px] border-border-crisp bg-bg-surface-card text-left">
      <div className="flex items-center justify-between border-b-[1.5px] border-border-crisp bg-bg-chrome-bar px-4 py-2 sm:px-6">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-ink-primary">
          DIRECT MESSAGE // POSTCARD DISPATCH
        </span>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.05em] text-ink-secondary">
          REQUIRED *
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <AnimatePresence mode="wait">
          {submitState === "success" ? (
            <motion.div
              key="success"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center justify-center py-8 text-center"
            >
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-[4px] border-[1.5px] border-border-crisp bg-note-mint text-ink-primary">
                <CheckCircle2 size={28} strokeWidth={2} aria-hidden="true" />
              </div>
              <h3 className="font-display text-3xl uppercase leading-none text-ink-primary">
                MESSAGE SENT
              </h3>
              <p className="type-body-regular mt-2 max-w-sm text-ink-secondary">
                Thanks for reaching out. I will review your note and get back to
                you shortly.
              </p>
              <Button
                variant="outline"
                size="md"
                onClick={() => setSubmitState("idle")}
                className="mt-6"
              >
                SEND ANOTHER MESSAGE
              </Button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              noValidate
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-4"
            >
              {/* Hidden Honeypot Anti-Spam Field */}
              <input
                type="text"
                {...register("honeypot")}
                className="hidden"
                aria-hidden="true"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-nickname"
                    className="font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-nickname"
                    type="text"
                    autoComplete="given-name"
                    placeholder="What should I call you?"
                    aria-invalid={Boolean(errors.nickname)}
                    aria-describedby={
                      errors.nickname ? "contact-nickname-error" : undefined
                    }
                    {...register("nickname")}
                    className={cn(
                      inputBaseClass,
                      errors.nickname ? "border-[#B91C1C]" : "border-border-crisp"
                    )}
                  />
                  {errors.nickname && (
                    <p
                      id="contact-nickname-error"
                      role="alert"
                      className="font-mono text-[11px] font-semibold text-[#B91C1C]"
                    >
                      {errors.nickname.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-fullname"
                    className="font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-fullname"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? "contact-fullname-error" : undefined
                    }
                    {...register("fullName")}
                    className={cn(
                      inputBaseClass,
                      errors.fullName ? "border-[#B91C1C]" : "border-border-crisp"
                    )}
                  />
                  {errors.fullName && (
                    <p
                      id="contact-fullname-error"
                      role="alert"
                      className="font-mono text-[11px] font-semibold text-[#B91C1C]"
                    >
                      {errors.fullName.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    {...register("email")}
                    className={cn(
                      inputBaseClass,
                      errors.email ? "border-[#B91C1C]" : "border-border-crisp"
                    )}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="font-mono text-[11px] font-semibold text-[#B91C1C]"
                    >
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Internship, project, or collaboration"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? "contact-subject-error" : undefined
                    }
                    {...register("subject")}
                    className={cn(
                      inputBaseClass,
                      errors.subject ? "border-[#B91C1C]" : "border-border-crisp"
                    )}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="font-mono text-[11px] font-semibold text-[#B91C1C]"
                    >
                      {errors.subject.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-xs font-bold uppercase tracking-[0.06em] text-ink-primary"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Tell me about the project, role, or problem you want to solve..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  {...register("message")}
                  className={cn(
                    inputBaseClass,
                    "min-h-[120px] resize-y",
                    errors.message ? "border-[#B91C1C]" : "border-border-crisp"
                  )}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="font-mono text-[11px] font-semibold text-[#B91C1C]"
                  >
                    {errors.message.message}
                  </p>
                )}
              </div>

              {submitState === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-[4px] border-[1.5px] border-[#B91C1C] bg-[#FEF2F2] p-3 text-sm font-medium text-[#991B1B]"
                >
                  <AlertCircle
                    size={16}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0"
                  />
                  <p>{errorMessage}</p>
                </div>
              )}

              <div className="flex justify-end pt-1">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={submitState === "loading"}
                  className="w-full sm:w-auto"
                >
                  {submitState === "loading" ? (
                    <>
                      <Loader2
                        size={15}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="animate-spin"
                      />
                      <span>SENDING...</span>
                    </>
                  ) : (
                    <>
                      <span>DISPATCH MESSAGE</span>
                      <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                    </>
                  )}
                </Button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
