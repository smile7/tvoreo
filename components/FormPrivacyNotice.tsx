"use client";

import Link from "next/link";
import { useDictionary } from "@/components/i18n/LocaleProvider";
import { LEGAL_COMPANY } from "@/lib/legal/company";

export function FormPrivacyNotice() {
  const { formPrivacy: p, locale } = useDictionary();
  const company = locale === "bg" ? LEGAL_COMPANY.name : LEGAL_COMPANY.nameLatin;
  return (
    <p className="form-privacy">
      {p.lead} <strong>{company}</strong>. {p.middle}{" "}
      <Link href={p.privacyHref}>{p.privacyLabel}</Link>.
    </p>
  );
}