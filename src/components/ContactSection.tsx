"use client";

import { useState, type ComponentType, type FormEvent, type SVGProps } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import type { ContactChannel } from "@/types/portfolio";

interface ContactSectionProps {
  contacts: ContactChannel[];
}

const contactIcons: Record<
  ContactChannel["id"],
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  email: Mail,
  whatsapp: MessageCircle,
  location: MapPin,
};

export function ContactSection({ contacts }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const emailChannel = contacts.find((c) => c.id === "email");
  const targetEmail = emailChannel?.value ?? "zullviindra890@gmail.com";

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Pesan Portfolio dari ${name.trim()}`);
    const body = encodeURIComponent(
      `Nama: ${name.trim()}\nEmail: ${email.trim()}\n\nPesan:\n${message.trim()}`
    );

    setSubmitted(true);
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-slate-100 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-blue-700">
            Kontak
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Mari Terhubung
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Terbuka untuk peluang kerja maupun diskusi profesional. Silakan hubungi melalui kontak berikut atau kirim pesan langsung.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Kartu Saluran Kontak */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {contacts.map((contact, idx) => {
              const Icon = contactIcons[contact.id];
              const isExternal = contact.href.startsWith("http");
              const isAnchor = contact.href.startsWith("#");
              const isFullSpan = idx === contacts.length - 1 && contacts.length % 2 === 1;

              return (
                <a
                  key={contact.id}
                  href={contact.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className={`group flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_14px_34px_rgba(37,99,235,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isFullSpan ? "sm:col-span-2" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      {!isAnchor ? (
                        <ArrowUpRight
                          className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600"
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                      {contact.label}
                    </h3>
                    <p className="mt-1 break-all font-mono text-xs font-medium text-blue-600">
                      {contact.value}
                    </p>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-500">
                    {contact.helperText}
                  </p>
                </a>
              );
            })}
          </div>

          {/* Form Kontak */}
          <div className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-6 sm:p-8 lg:col-span-5">
            <h3 className="font-display text-xl font-bold text-slate-900">
              Kirim Pesan Cepat
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Isi formulir berikut untuk membuka aplikasi email dengan pesan yang sudah terisi.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Nama Lengkap
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Masukkan nama Anda"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="nama@perusahaan.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Tuliskan keperluan atau pertanyaan Anda..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Kirim Pesan</span>
              </button>

              {submitted ? (
                <p className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-xs font-medium text-blue-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Aplikasi email dibuka. Terima kasih telah menghubungi!</span>
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
