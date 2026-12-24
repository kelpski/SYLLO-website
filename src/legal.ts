/**
 * Operator (data controller / seller) details used on every legal page.
 * The values below are PLACEHOLDERS: the founder must fill them in before launch.
 * Keep them visibly bracketed until then so nobody mistakes them for real details.
 */
import { contactEmail } from "@/lib/env";

export const legal = {
  companyName: "[Company name — to be added]",
  regNo: "[Registration number — to be added]",
  address: "[Registered address — to be added]",
  /** Privacy / legal contact. Falls back to a visible placeholder until NEXT_PUBLIC_CONTACT_EMAIL is set. */
  email: contactEmail ?? "[Contact email — to be added]",
  /** Date shown as "Last updated" on all legal pages (ISO). */
  updated: "2026-12-24",
  /** Supervisory authority for complaints (Latvia). */
  authority: {
    name: { en: "Data State Inspectorate (Datu valsts inspekcija)", lv: "Datu valsts inspekcija" },
    url: "https://www.dvi.gov.lv",
  },
} as const;

/** True while any operator detail is still a placeholder. */
export const legalHasPlaceholders = [legal.companyName, legal.regNo, legal.address, legal.email].some((v) =>
  v.startsWith("["),
);
