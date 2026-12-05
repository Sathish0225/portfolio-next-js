import type { ReactNode } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { SectionHeader } from "@/components/shared/section-header";
import { contactLinks } from "@/data/contact";
import { socialLinks } from "@/data/social";

export const metadata = {
  title: "Contact | Sathishkumar Ranganathan",
  description:
    "Get in touch about full-stack, mobile or AI projects, roles and collaborations.",
};

const icons: Record<string, ReactNode> = {
  github: <Github className="h-5 w-5" />,
  linkedin: <Linkedin className="h-5 w-5" />,
  mail: <Mail className="h-5 w-5" />,
  phone: <Phone className="h-5 w-5" />,
  location: <MapPin className="h-5 w-5" />,
};

const isLink = (url: string) => /^(https?:|mailto:|tel:)/.test(url);
const displayValue = (url: string) =>
  url.replace(/^(mailto:|tel:|https?:\/\/)/, "");

const enter =
  "animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-700";

export default function ContactPage() {
  // Email/phone already appear as contact rows, so only show the rest here.
  const profiles = socialLinks.filter(
    (s) => !contactLinks.some((c) => c.url === s.url),
  );

  return (
    <section className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-grid opacity-60" />

      <div className="container mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-20">
        <SectionHeader
          asPageTitle
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build <span className="text-gradient">something</span>
            </>
          }
          description="Have a project in mind, a role to discuss or just want to say hello? Send a message and I'll get back to you soon."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-5">
          {/* Details */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <div
              style={{ animationDelay: "80ms" }}
              className={`bento relative overflow-hidden p-6 ${enter}`}
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-primary/15 blur-3xl" />
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                Open to opportunities
              </span>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                Full-time roles, freelance projects and collaborations — in
                Singapore, India or remote.
              </p>
            </div>

            <div
              style={{ animationDelay: "140ms" }}
              className={`bento divide-y p-2 ${enter}`}
            >
              {contactLinks.map((contact) => {
                const body = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      {icons[contact.icon]}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-muted-foreground">
                        {contact.name}
                      </span>
                      <span className="block truncate font-medium">
                        {displayValue(contact.url)}
                      </span>
                    </span>
                  </>
                );

                return isLink(contact.url) ? (
                  <a
                    key={contact.id}
                    href={contact.url}
                    className="group flex items-center gap-4 rounded-xl p-4 transition-colors hover:bg-primary/5"
                  >
                    {body}
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </a>
                ) : (
                  <div key={contact.id} className="flex items-center gap-4 p-4">
                    {body}
                  </div>
                );
              })}
            </div>

            <div
              style={{ animationDelay: "200ms" }}
              className={`grid grid-cols-2 gap-4 ${enter}`}
            >
              {profiles.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento group flex items-center justify-between p-5 transition-colors hover:border-primary/40"
                >
                  <span className="flex items-center gap-3 font-medium">
                    <span className="text-primary">{icons[social.icon]}</span>
                    {social.name}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div
            style={{ animationDelay: "120ms" }}
            className={`bento p-6 md:p-8 lg:col-span-3 ${enter}`}
          >
            <h2 className="text-xl font-bold">Send me a message</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Tell me a little about what you have in mind.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
