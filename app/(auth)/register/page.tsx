"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, UserRound, UserPlus } from "lucide-react";
import { usePreferences } from "@/lib/i18n";
import { useToast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthFormCard, SocialButtons, AuthFooter } from "@/components/auth/auth-form-card";

export default function RegisterPage() {
  const { t } = usePreferences();
  const { toast } = useToast();
  const router = useRouter();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(t("auth.nameRequired"));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t("auth.invalidEmail"));
      return;
    }
    if (password.length < 8) {
      setError(t("auth.passwordShort"));
      return;
    }
    if (password !== confirm) {
      setError(t("auth.passwordMismatch"));
      return;
    }
    setError(null);
    toast(t("auth.registerSuccess"), "success");
    router.push("/dashboard");
  };

  return (
    <>
      <AuthFormCard title={t("auth.registerTitle")} subtitle={t("auth.registerSubtitle")}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-text-secondary" htmlFor="reg-name">
              {t("auth.fullName")}
            </label>
            <Input
              id="reg-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("auth.fullNamePlaceholder")}
              icon={<UserRound />}
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-text-secondary" htmlFor="reg-email">
              {t("auth.email")}
            </label>
            <Input
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("auth.emailPlaceholder")}
              icon={<Mail />}
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-text-secondary" htmlFor="reg-password">
                {t("auth.password")}
              </label>
              <div className="relative">
                <Input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t("auth.passwordPlaceholder")}
                  icon={<Lock />}
                  required
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-text-secondary" htmlFor="reg-confirm">
                {t("auth.confirmPassword")}
              </label>
              <Input
                id="reg-confirm"
                type={showPassword ? "text" : "password"}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder={t("auth.passwordPlaceholder")}
                icon={<Lock />}
                required
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary transition-colors hover:text-primary"
          >
            {showPassword ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
            {showPassword ? t("auth.hidePassword") : t("auth.showPassword")}
          </button>

          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-text-secondary">
            <input
              type="checkbox"
              required
              className="mt-0.5 size-4 rounded-md border-glass-line accent-primary"
            />
            <span>
              {t("auth.agree")}{" "}
              <Link href="#" className="font-semibold text-primary hover:underline">
                {t("auth.terms")}
              </Link>{" "}
              {t("auth.and")}{" "}
              <Link href="#" className="font-semibold text-primary hover:underline">
                {t("auth.privacy")}
              </Link>
            </span>
          </label>

          {error && (
            <p className="rounded-xl bg-danger/10 px-3.5 py-2.5 text-xs font-medium text-danger animate-fade-in">
              {error}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full">
            <UserPlus />
            {t("auth.createAccount")}
          </Button>
        </form>

        <SocialButtons
          orLabel={t("auth.orContinue")}
          googleLabel={t("auth.google")}
          githubLabel={t("auth.github")}
        />
      </AuthFormCard>

      <AuthFooter
        prompt={t("auth.haveAccount")}
        linkLabel={t("auth.signIn")}
        href="/login"
      />
    </>
  );
}
