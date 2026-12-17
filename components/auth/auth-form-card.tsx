"use client";

import * as React from "react";
import Link from "next/link";

export function AuthFormCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="glass-strong relative overflow-hidden rounded-3xl p-8 shadow-float animate-scale-in">
      {/* Decorative glow */}
      <div
        className="pointer-events-none absolute -end-20 -top-20 size-64 rounded-full bg-gradient-to-br from-[#7866FF]/25 to-[#54D6E8]/18 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -start-16 size-56 rounded-full bg-gradient-to-tr from-[#5B9CFF]/18 to-transparent blur-3xl"
        aria-hidden="true"
      />

      <div className="relative">
        <h1 className="text-2xl font-bold tracking-tight text-text-primary">{title}</h1>
        <p className="mt-1.5 text-sm text-text-secondary">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}

export function SocialButtons({
  orLabel,
  googleLabel,
  githubLabel,
}: {
  orLabel: string;
  googleLabel: string;
  githubLabel: string;
}) {
  return (
    <div className="mt-6">
      <div className="relative">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <span className="w-full border-t border-glass-line" />
        </div>
        <div className="relative flex justify-center">
          <span className="glass-strong rounded-full px-3 py-1 text-xs text-text-secondary">
            {orLabel}
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <button
          type="button"
          className="glass flex h-11 items-center justify-center gap-2 rounded-xl text-sm font-semibold text-text-primary transition-glass hover:-translate-y-0.5 hover:border-primary/35 hover:text-primary"
        >
          <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52Z"
            />
          </svg>
          {googleLabel}
        </button>
        <button
          type="button"
          className="glass flex h-11 items-center justify-center gap-2 rounded-xl text-sm font-semibold text-text-primary transition-glass hover:-translate-y-0.5 hover:border-primary/35 hover:text-primary"
        >
          <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden="true">
            <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.24 10.24 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
          </svg>
          {githubLabel}
        </button>
      </div>
    </div>
  );
}

export function AuthFooter({
  prompt,
  linkLabel,
  href,
}: {
  prompt: string;
  linkLabel: string;
  href: string;
}) {
  return (
    <p className="mt-6 text-center text-sm text-text-secondary">
      {prompt}{" "}
      <Link href={href} className="font-semibold text-primary hover:underline">
        {linkLabel}
      </Link>
    </p>
  );
}
