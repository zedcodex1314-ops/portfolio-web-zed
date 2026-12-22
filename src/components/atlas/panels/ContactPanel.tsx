"use client";

import type { ComponentType, SVGProps } from "react";

import {
  GitHubIcon,
  GlobeIcon,
  LinkedinIcon,
  MailIcon,
  PinIcon,
} from "@/components/ui/Icons";
import type { Profile } from "@/types/portfolio";

import { ContactForm } from "./ContactForm";

type ContactLink = {
  label: string;
  value: string;
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export function ContactPanel({ profile }: { profile: Profile | null }) {
  const links: ContactLink[] = [];
  if (profile?.email) {
    links.push({
      label: "Correo",
      value: profile.email,
      href: `mailto:${profile.email}`,
      Icon: MailIcon,
    });
  }
  if (profile?.githubUrl) {
    links.push({
      label: "GitHub",
      value: profile.githubUrl.replace(/^https?:\/\//, ""),
      href: profile.githubUrl,
      Icon: GitHubIcon,
    });
  }
  if (profile?.linkedinUrl) {
    links.push({
      label: "LinkedIn",
      value: profile.linkedinUrl.replace(/^https?:\/\//, ""),
      href: profile.linkedinUrl,
      Icon: LinkedinIcon,
    });
  }
  if (profile?.websiteUrl) {
    links.push({
      label: "Sitio web",
      value: profile.websiteUrl.replace(/^https?:\/\//, ""),
      href: profile.websiteUrl,
      Icon: GlobeIcon,
    });
  }

  return (
    <div className="grid gap-6">
      <div>
        <p className="text-sm text-muted">
          Estoy disponible para proyectos de desarrollo web, móvil y sistemas
          geoespaciales (GIS).
        </p>

        <ul className="mt-4 space-y-4">
          {profile?.location ? (
            <li className="flex items-center gap-3 text-sm text-ink">
              <PinIcon className="h-5 w-5 text-violet-2" />
              {profile.location}
            </li>
          ) : null}

          {links.map(({ label, value, href, Icon }) => (
            <li key={href}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="flex items-start gap-3 text-sm text-ink transition-colors hover:text-white"
              >
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-sky" />
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-[0.16em] text-muted">
                    {label}
                  </span>
                  <span className="break-all">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-line pt-5">
        <ContactForm />
      </div>
    </div>
  );
}
