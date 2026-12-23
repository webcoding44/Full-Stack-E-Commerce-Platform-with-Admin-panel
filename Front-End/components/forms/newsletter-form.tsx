"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { newsletterSchema, type NewsletterValues } from "@/lib/validations/forms";
import { subscribeToNewsletter } from "@/services/newsletter";

type Status = "idle" | "success" | "error";

export function NewsletterForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({ resolver: zodResolver(newsletterSchema), defaultValues: { email: "" } });

  const onSubmit = async ({ email }: NewsletterValues) => {
    setStatus("idle");
    try {
      await subscribeToNewsletter(email);
      setStatus("success");
      setMessage("You're on the list! (Demo mode — no email has been stored.)");
      reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full max-w-md">
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby="newsletter-feedback"
            className="field-input border-white/20 bg-white/10 text-white placeholder:text-white/50 hover:border-white/40 focus:bg-white/15 aria-[invalid=true]:border-amber"
            {...register("email")}
          />
        </div>
        <Button type="submit" variant="lime" loading={isSubmitting} className="h-11">
          {isSubmitting ? "Subscribing…" : <>Subscribe <Send className="size-4" aria-hidden /></>}
        </Button>
      </div>
      <div id="newsletter-feedback" aria-live="polite" className="mt-3 min-h-5 text-sm">
        {errors.email ? (
          <p className="flex items-center gap-1.5 text-amber"><CircleAlert className="size-4" aria-hidden /> {errors.email.message}</p>
        ) : status === "success" ? (
          <p className="flex items-center gap-1.5 text-lime"><CircleCheck className="size-4" aria-hidden /> {message}</p>
        ) : status === "error" ? (
          <p className="flex items-center gap-1.5 text-amber"><CircleAlert className="size-4" aria-hidden /> {message}</p>
        ) : (
          <p className="text-white/55">No spam, unsubscribe anytime.</p>
        )}
      </div>
    </form>
  );
}
