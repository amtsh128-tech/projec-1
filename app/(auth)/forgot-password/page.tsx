"use client";

import * as React from "react";
import Link from "next/link";
import { Mail, Send, ArrowLeft, KeyRound } from "lucide-react";
import { usePreferences } from "@/lib/i18n";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthFormCard } from "@/components/auth/auth-form-card";

export default function ForgotPasswordPage() {
  const { t, lang } = usePreferences();
  const { toast } = useToast();
  const [email, setEmail] = React.useState("");
  const [sent, setSent] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    toast(t("auth.resetSent"), "success");
  };

  return (
    <>
      <AuthFormCard title={t("auth.forgotTitle")} subtitle={t("auth.forgotSubtitle")}>
        {sent ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center animate-scale-in">
            <div className="flex size-16 items-center justify-center rounded-3xl bg-gradient-mint text-white shadow-[0_12px_36px_rgba(62,207,142,0.4)]">
              <KeyRound className="size-7" />
            </div>
            <p className="text-sm leading-relaxed text-text-secondary">{t("auth.resetSent")}</p>
            <Link href="/login">
              <Button variant="secondary" className="mt-2">
                <ArrowLeft className="rtl:rotate-180" />
                {t("auth.backToLogin")}
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-text-secondary" htmlFor="forgot-email">
                {t("auth.email")}
              </label>
              <Input
                id="forgot-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("auth.emailPlaceholder")}
                icon={<Mail />}
                required
              />
            </div>

            <Button type="submit" size="lg" className="w-full">
              <Send />
              {t("auth.sendReset")}
            </Button>

            <div className="flex justify-center pt-1">
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-secondary transition-colors hover:text-primary"
              >
                <ArrowLeft className="size-4 rtl:rotate-180" />
                {t("auth.backToLogin")}
              </Link>
            </div>
          </form>
        )}
      </AuthFormCard>
    </>
  );
}
