import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/seo/metadata";

export function ButtonLink({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link
      prefetch={false}
      className={`button ${secondary ? "button-secondary" : "button-primary"}`}
      href={href}
    >
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link prefetch={false} className="text-link" href={href}>
      {children} <ArrowRight size={17} aria-hidden="true" />
    </Link>
  );
}

export function InnerHeading({
  title,
  intro,
  trail,
  children,
}: {
  title: string;
  intro: string;
  trail: readonly Crumb[];
  children?: ReactNode;
}) {
  return (
    <div className="wrap inner-heading">
      <Breadcrumbs trail={trail} />
      <h1>{title}</h1>
      <p className="lede">{intro}</p>
      {children}
    </div>
  );
}

export function FaqList({
  questions,
}: {
  questions: readonly (readonly [string, string])[];
}) {
  return (
    <div className="faq-list">
      {questions.map(([question, answer]) => (
        <details key={question}>
          <summary>
            {question}
            <span aria-hidden="true" />
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
