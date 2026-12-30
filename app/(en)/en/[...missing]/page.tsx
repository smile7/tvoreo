import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";

export const metadata: Metadata = {
  title: `${getDictionary("en").notFound.title} | Tvoreo`,
};

/* Улавя непознатите адреси, за да се покаже 404 на правилния език. */
export default function Missing() {
  notFound();
}
