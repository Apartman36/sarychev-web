import type { Locale } from "../utils/site";
import { localePath } from "../utils/site";
import { t } from "../i18n/ui";

export interface NavItem {
  key: string;
  label: string;
  href: string;
  match: string;
}

export function getNavigation(locale: Locale): NavItem[] {
  return [
    { key: "work", label: t(locale, "work"), href: localePath(locale, "/work/"), match: `/${locale}/work/` },
    { key: "about", label: t(locale, "about"), href: localePath(locale, "/about/"), match: `/${locale}/about/` },
    { key: "uses", label: t(locale, "uses"), href: localePath(locale, "/uses/"), match: `/${locale}/uses/` },
    { key: "contact", label: t(locale, "contact"), href: localePath(locale, "/contact/"), match: `/${locale}/contact/` },
  ];
}
