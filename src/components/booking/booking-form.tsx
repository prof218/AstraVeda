"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, Mail, MessageCircle } from "lucide-react";
import { pricingPlans } from "@/data/pricing";
import { site } from "@/data/site";
import { Field, Input, Textarea, ariaFor } from "@/components/ui/form";
import { cn, formatPrice } from "@/lib/utils";

const schema = z.object({
  type: z.string().min(1, "Please choose a consultation"),
  name: z.string().trim().min(2, "Please enter your name"),
  dob: z.string().min(1, "Please enter your date of birth"),
  tob: z.string().optional(),
  unknownTime: z.boolean().optional(),
  pob: z.string().trim().min(2, "Please enter your place of birth"),
  question: z.string().trim().min(5, "Please write your question"),
}).refine((v) => v.unknownTime || (v.tob && v.tob.length > 0), { path: ["tob"], message: "Enter your birth time, or tick “I don’t know”" });

type Values = z.infer<typeof schema>;

function formatDob(iso: string) {
  const [y, m, d] = iso.split("-");
  return y && m && d ? `${d}-${m}-${y}` : iso;
}

/**
 * Booking without a backend: builds a ready-to-send message and opens it in
 * WhatsApp or the visitor's email app, addressed to Mahender Singh.
 */
export function BookingForm() {
  const params = useSearchParams();
  const initial = pricingPlans.some((p) => p.id === params.get("type")) ? params.get("type")! : "phone-30";
  const [sent, setSent] = useState<null | "whatsapp" | "email">(null);
  const { register, handleSubmit, setValue, control, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { type: initial, name: "", dob: "", tob: "", unknownTime: false, pob: "", question: "" },
  });
  const type = useWatch({ control, name: "type" });
  const unknownTime = useWatch({ control, name: "unknownTime" });
  const plan = pricingPlans.find((p) => p.id === type);

  const buildMessage = (v: Values) => {
    const p = pricingPlans.find((x) => x.id === v.type)!;
    return [
      "Namaste Mahender Singh ji,",
      "",
      `I would like to book: ${p.name} (${p.duration}) — ${formatPrice(p.price)}.`,
      "",
      `Name: ${v.name}`,
      `Date of birth: ${formatDob(v.dob)}`,
      `Time of birth: ${v.unknownTime ? "Not known" : v.tob}`,
      `Place of birth: ${v.pob}`,
      "",
      `My question: ${v.question}`,
      "",
      "(Sent from the MS Astrology website)",
    ].join("\n");
  };

  const send = (via: "whatsapp" | "email") =>
    handleSubmit((v) => {
      const text = buildMessage(v);
      if (via === "whatsapp") {
        window.open(`https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      } else {
        const subject = `Consultation request — ${pricingPlans.find((p) => p.id === v.type)!.name}`;
        window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      }
      setSent(via);
    })();

  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); send("whatsapp"); }} className="grid gap-10 lg:grid-cols-[1fr_22rem]">
      <div className="min-w-0 space-y-10">
        {/* 1. Consultation */}
        <fieldset>
          <legend className="mb-4 text-2xl">1. Choose a consultation</legend>
          <div role="radiogroup" className="grid gap-3 sm:grid-cols-3">
            {pricingPlans.map((p) => {
              const on = type === p.id;
              return (
                <label key={p.id}
                  className={cn("relative flex cursor-pointer flex-col rounded-2xl border p-5 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-lavender",
                    on ? "border-lavender bg-surface-2" : "border-line bg-surface hover:border-line-strong")}>
                  <input type="radio" value={p.id} className="sr-only" {...register("type")} />
                  <span className="font-semibold text-star">{p.name}</span>
                  <span className="mt-1 text-sm text-muted">{p.duration} · {p.modes.join(" / ")}</span>
                  <span className="mt-3 font-display text-3xl text-star">{formatPrice(p.price)}</span>
                  {on && <Check className="absolute right-4 top-4 size-4 text-lavender" aria-hidden />}
                </label>
              );
            })}
          </div>
          {errors.type && <p role="alert" className="mt-2 text-xs text-danger">{errors.type.message}</p>}
        </fieldset>

        {/* 2. Details */}
        <fieldset className="grid gap-5 sm:grid-cols-2">
          <legend className="mb-4 text-2xl sm:col-span-2">2. Your details</legend>
          <Field label="Full name" htmlFor="bk-name" error={errors.name?.message} required className="sm:col-span-2">
            <Input autoComplete="name" {...ariaFor("bk-name", errors.name)} {...register("name")} />
          </Field>
          <Field label="Date of birth" htmlFor="bk-dob" error={errors.dob?.message} required>
            <Input type="date" {...ariaFor("bk-dob", errors.dob)} {...register("dob")} />
          </Field>
          <Field label="Time of birth" htmlFor="bk-tob" error={errors.tob?.message} required={!unknownTime}>
            <Input type="time" disabled={unknownTime} {...ariaFor("bk-tob", errors.tob)} {...register("tob")} />
            <label className="mt-1 flex items-center gap-2 text-xs text-muted">
              <input type="checkbox" className="size-4 accent-violet" {...register("unknownTime", { onChange: (e) => e.target.checked && setValue("tob", "") })} />
              I don&apos;t know my birth time
            </label>
          </Field>
          <Field label="Place of birth" htmlFor="bk-pob" error={errors.pob?.message} required className="sm:col-span-2">
            <Input placeholder="City, State, Country" {...ariaFor("bk-pob", errors.pob)} {...register("pob")} />
          </Field>
          <Field
            label={type === "email-3" ? "Your questions (up to 3)" : "Your question"}
            htmlFor="bk-q" error={errors.question?.message} required className="sm:col-span-2"
          >
            <Textarea rows={5} placeholder="What would you like guidance on?" {...ariaFor("bk-q", errors.question)} {...register("question")} />
          </Field>
        </fieldset>
      </div>

      {/* 3. Send */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-[20px] border border-line bg-abyss p-6">
          <h2 className="text-2xl">3. Send your request</h2>
          {plan && (
            <p className="mt-3 text-sm text-muted">
              <span className="text-star">{plan.name}</span> · {plan.duration} · <span className="text-star">{formatPrice(plan.price)}</span>
            </p>
          )}
          <div className="mt-6 space-y-3">
            <button type="submit"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 font-semibold text-[#06290f] transition-opacity hover:opacity-90">
              <MessageCircle className="size-5" aria-hidden /> Send on WhatsApp
            </button>
            <button type="button" onClick={() => send("email")}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-line-strong bg-surface px-6 font-semibold text-star transition-colors hover:bg-surface-2">
              <Mail className="size-5" aria-hidden /> Send by Email
            </button>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-faint">
            Your message opens ready to send to Mahender Singh. He confirms the time and payment with you directly.
          </p>
          {sent && (
            <p role="status" className="mt-4 rounded-xl border border-lavender/40 bg-surface p-3 text-sm text-star">
              {sent === "whatsapp" ? "WhatsApp opened — just press send." : "Your email app opened — just press send."}
            </p>
          )}
        </div>
      </aside>
    </form>
  );
}
