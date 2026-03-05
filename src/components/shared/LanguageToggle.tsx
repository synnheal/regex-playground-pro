"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Languages } from "lucide-react";

export function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("layout");

  const toggle = () => {
    const next = locale === "en" ? "fr" : "en";
    const newPath = pathname.replace(`/${locale}`, `/${next}`);
    router.push(newPath);
  };

  return (
    <Button variant="ghost" size="sm" onClick={toggle} aria-label={t("toggleLanguage")}>
      <Languages className="h-4 w-4 mr-1" />
      {locale.toUpperCase()}
    </Button>
  );
}
