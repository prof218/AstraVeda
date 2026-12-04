import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/common/page-hero";
import { BookingForm } from "@/components/booking/booking-form";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description: "Book a phone or email astrology consultation with Mahender Singh — send your details on WhatsApp or by email.",
  alternates: { canonical: "/book-consultation" },
};

export default function BookConsultationPage() {
  return (
    <>
      <PageHero
        eyebrow="Book"
        title={<>Book in <em>one minute.</em></>}
        description="Fill in your details. Send them on WhatsApp or by email."
        crumbs={[{ label: "Book Consultation" }]}
        className="pb-10 sm:pb-12"
      />
      <section className="pb-28">
        <div className="container-cosmic">
          <Suspense fallback={<div className="h-96 rounded-[20px] border border-line" />}>
            <BookingForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
