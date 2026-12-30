import { getDictionary, type Locale } from "@/lib/i18n";

/** @deprecated Use getDictionary(locale).faq.items */
export function getFaq(locale: Locale = "bg") {
  return getDictionary(locale).faq.items;
}

/** Bulgarian FAQ — kept for any legacy imports */
export const FAQ = getDictionary("bg").faq.items;