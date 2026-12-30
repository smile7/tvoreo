"use client";

import Link from "next/link";
import { useDictionary } from "@/components/i18n/LocaleProvider";
import { LEGAL_COMPANY } from "@/lib/legal/company";

export function FormPrivacyNotice() {
  const p = useDictionary().formPrivacy;
  return (
    <p className="form-privacy">
      {p.lead} <strong>{LEGAL_COMPANY.name}</strong>. {p.middle}{" "}
      <Link href={p.privacyHref}>{p.privacyLabel}</Link>.
    </p>
  );
}