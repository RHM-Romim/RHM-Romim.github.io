"use client";

import Link from "next/link";
import { Download } from "jiggicons-react";
import {
  profile,
  experience,
  education,
  featuredProject,
  moreProjects,
  publications,
  skills,
  site,
} from "@content";

function highlightAuthor(authors: string, name: string) {
  const idx = authors.toLowerCase().indexOf(name.toLowerCase());
  if (idx === -1) return authors;
  return (
    <>
      {authors.slice(0, idx)}
      <strong className="font-semibold text-fg">{authors.slice(idx, idx + name.length)}</strong>
      {authors.slice(idx + name.length)}
    </>
  );
}

export default function ResumePage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const cvPdfHref =
    profile.cvPdf && profile.cvPdf.startsWith("/") && basePath
      ? `${basePath}${profile.cvPdf}`
      : profile.cvPdf;
  const allProjects = [featuredProject, ...moreProjects];
  const siteHost = site.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <div className="mx-auto max-w-2xl px-5 py-10 text-[13.5px] leading-relaxed">
      {/* Screen-only actions */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 print:hidden">
        <Link
          href="/"
          className="text-subtle underline decoration-line underline-offset-4 transition-colors hover:text-accent"
        >
          ← Back to portfolio
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {cvPdfHref && (
            <>
              <a
                href={cvPdfHref}
                download="Md_Robiul_Hasan_Murshed_Romim_CV.pdf"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-[12px] font-medium text-bg transition-opacity hover:opacity-90"
              >
                <Download variant="duotone" size={14} animate="hover" />
                <span>Download PDF</span>
              </a>
              <a
                href={cvPdfHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center rounded-full border border-line bg-surface px-3 py-1.5 text-[12px] font-medium text-fg transition-colors hover:border-accent/60 hover:text-accent"
              >
                Open PDF
              </a>
            </>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center rounded-full border border-line px-3 py-1.5 text-[12px] text-subtle transition-colors hover:border-accent/50 hover:text-fg"
          >
            Print
          </button>
        </div>
      </div>

      {/* Printable ATS-clean CV mirroring the uploaded PDF */}
      <article className="space-y-5">
        <header className="space-y-1.5 border-b border-line pb-4 text-center sm:text-left">
          <h1 className="text-2xl font-semibold tracking-tight">{profile.name}</h1>
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[12.5px] text-subtle sm:justify-start">
            <span>{profile.fullLocation ?? profile.location}</span>
            <span>|</span>
            <a
              href={`mailto:${profile.email}`}
              className="underline decoration-line underline-offset-2 hover:text-accent"
            >
              {profile.email}
            </a>
            {profile.phone && (
              <>
                <span>|</span>
                <a
                  href={`tel:${profile.phone}`}
                  className="underline decoration-line underline-offset-2 hover:text-accent"
                >
                  {profile.phone}
                </a>
              </>
            )}
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[12.5px] text-subtle sm:justify-start">
            <a
              href="https://linkedin.com/in/rhm-romim"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-line underline-offset-2 hover:text-accent"
            >
              linkedin.com/in/rhm-romim
            </a>
            <span>|</span>
            <a
              href="https://github.com/RHM-Romim"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-line underline-offset-2 hover:text-accent"
            >
              github.com/RHM-Romim
            </a>
            <span>|</span>
            <a
              href={`${site.url.replace(/\/$/, "")}/`}
              className="underline decoration-line underline-offset-2 hover:text-accent"
            >
              {siteHost}
            </a>
          </p>
        </header>

        <section className="space-y-1.5">
          <h2 className="border-b border-line/70 pb-1 text-xs font-semibold tracking-wider text-subtle uppercase">
            Summary
          </h2>
          <p className="text-muted">
            {profile.cvSummary ?? profile.tldr.replace(/^tl;dr:\s*/i, "")}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="border-b border-line/70 pb-1 text-xs font-semibold tracking-wider text-subtle uppercase">
            Education
          </h2>
          {education.map((ed) => (
            <div key={ed.institution} className="space-y-0.5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-medium text-fg">{ed.degree}</span>
                <span className="text-subtle whitespace-nowrap">
                  {ed.cvPeriod ?? `${ed.start} – ${ed.end}`}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 text-muted italic">
                <span>{ed.institution}</span>
                {ed.location && <span className="text-subtle whitespace-nowrap">{ed.location}</span>}
              </div>
              {ed.detail && (
                <ul className="space-y-0.5 pt-0.5 pl-4 text-muted">
                  <li className="list-disc">{ed.detail}</li>
                </ul>
              )}
            </div>
          ))}
        </section>

        <section className="space-y-2.5">
          <h2 className="border-b border-line/70 pb-1 text-xs font-semibold tracking-wider text-subtle uppercase">
            Experience
          </h2>
          {experience.map((e) => (
            <div key={e.company} className="space-y-1">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-medium text-fg">{e.role}</span>
                <span className="text-subtle whitespace-nowrap">
                  {e.cvPeriod ?? `${e.start} – ${e.end}`}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 text-muted italic">
                <span>{e.company}</span>
                {e.location && <span className="text-subtle whitespace-nowrap">{e.location}</span>}
              </div>
              {e.highlights.length > 0 && (
                <ul className="space-y-1 pt-0.5 pl-4 text-muted">
                  {e.highlights.map((h) => (
                    <li key={h} className="list-disc">
                      {h}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>

        <section className="space-y-2.5">
          <h2 className="border-b border-line/70 pb-1 text-xs font-semibold tracking-wider text-subtle uppercase">
            Projects
          </h2>
          {allProjects.map((p) => {
            const bullets = p.cvHighlights && p.cvHighlights.length > 0 ? p.cvHighlights : p.highlights;
            const techList = p.cvTags && p.cvTags.length > 0 ? p.cvTags : p.tags;
            return (
              <div key={p.name} className="space-y-1">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-medium text-fg">{p.name}</span>
                  {p.period && <span className="text-subtle whitespace-nowrap">{p.period}</span>}
                </div>
                {techList.length > 0 && (
                  <p className="text-[12.5px] text-subtle italic">{techList.join(", ")}</p>
                )}
                {bullets.length > 0 ? (
                  <ul className="space-y-1 pt-0.5 pl-4 text-muted">
                    {bullets.map((b) => (
                      <li key={b} className="list-disc">
                        {b}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted">{p.description}</p>
                )}
              </div>
            );
          })}
        </section>

        <section className="space-y-2">
          <h2 className="border-b border-line/70 pb-1 text-xs font-semibold tracking-wider text-subtle uppercase">
            Publications
          </h2>
          {publications.map((pub) => (
            <div key={pub.title} className="flex items-baseline justify-between gap-4">
              <p className="text-muted">
                {highlightAuthor(pub.authors, profile.name)}. &ldquo;{pub.title}.&rdquo;{" "}
                <em>
                  {pub.venue}
                  {pub.status ? ` (${pub.status})` : ""}
                </em>
              </p>
              <span className="shrink-0 text-subtle whitespace-nowrap">{pub.year}</span>
            </div>
          ))}
        </section>

        <section className="space-y-1.5">
          <h2 className="border-b border-line/70 pb-1 text-xs font-semibold tracking-wider text-subtle uppercase">
            Technical Skills
          </h2>
          {skills.map((g) => (
            <p key={g.category} className="text-muted">
              <span className="font-medium text-fg">{g.category}:</span> {g.items.join(", ")}
            </p>
          ))}
        </section>
      </article>
    </div>
  );
}
