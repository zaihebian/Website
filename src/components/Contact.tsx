"use client";

import { Envelope, MapPin, Phone } from "@phosphor-icons/react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { useConsultation } from "@/components/ConsultationProvider";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_LABEL } from "@/lib/site";

export default function Contact() {
  const { openConsultation } = useConsultation();

  return (
    <section id="contact" className="relative scroll-mt-20 px-4 py-28 sm:px-6 lg:py-36" data-track-section="contact">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-12 lg:py-24">
            <div
              className="pointer-events-none absolute inset-0"
              style={{ backgroundImage: "radial-gradient(90% 120% at 50% 0%, rgba(13,110,140,0.07), transparent 60%)" }}
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tighter text-[var(--ink)] sm:text-5xl">
                Ready to eliminate busywork?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[var(--ink-dim)]">
                Let&apos;s identify the biggest bottlenecks in your business and automate them.
              </p>
              <div className="mt-10">
                <button type="button" onClick={openConsultation} className="btn-primary" data-track-click="contact-consultation-cta">
                  Book a consultation
                </button>
              </div>
              <div className="mt-12 flex flex-col items-center justify-center gap-4 text-sm text-[var(--ink-faint)] sm:flex-row sm:gap-8">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 transition hover:text-[var(--ink)]"
                  data-track-click="contact-email"
                >
                  <Envelope size={16} aria-hidden="true" />
                  {CONTACT_EMAIL}
                </a>
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="inline-flex items-center gap-2 transition hover:text-[var(--ink)]"
                  data-track-click="contact-phone"
                >
                  <Phone size={16} aria-hidden="true" />
                  {CONTACT_PHONE_LABEL}
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin size={16} aria-hidden="true" />
                  Athlone, Ireland
                </span>
              </div>

              <div className="relative mt-10 border-t border-[var(--line)] pt-8">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--ink-faint)]">
                  European &amp; Irish enterprise support
                </p>
                {/* Partner logos for light surfaces: the artwork is the coloured lockup each body
                    publishes for white backgrounds, so it sits on a white credential band. */}
                <div className="mt-6 rounded-2xl border border-[var(--line)] bg-white px-6 py-6">
                  <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-0">
                    <Image
                      src="/official-support/eu-erdf-lockup.png"
                      alt="European Union, European Regional Development Fund"
                      width={1455}
                      height={453}
                      className="h-12 w-auto object-contain sm:px-5"
                    />
                    <span aria-hidden="true" className="hidden h-10 w-px shrink-0 bg-[rgba(13,110,140,0.22)] sm:block" />
                    <Image
                      src="/official-support/enterprise-ireland-light.png"
                      alt="Enterprise Ireland"
                      width={1002}
                      height={326}
                      className="h-12 w-auto object-contain sm:px-5"
                    />
                    <span aria-hidden="true" className="hidden h-10 w-px shrink-0 bg-[rgba(13,110,140,0.22)] sm:block" />
                    <Image
                      src="/official-support/local-enterprise-office-light.png"
                      alt="Local Enterprise Office"
                      width={354}
                      height={114}
                      className="h-12 w-auto object-contain sm:px-5"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
