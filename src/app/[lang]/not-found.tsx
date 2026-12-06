import Link from "next/link";
import { lang } from "next/root-params";
import { defaultLocale, isLocale, localizedHref } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function NotFound() {
  const value = await lang();
  const locale = isLocale(value) ? value : defaultLocale;
  const { notFound } = getDictionary(locale);

  return (
    <main
      id="main"
      tabIndex={-1}
      className="container flex flex-1 flex-col items-start py-16 outline-none sm:py-24"
    >
      <h1 className="min-w-0 font-display text-3xl font-semibold [overflow-wrap:break-word] text-teal-deep sm:text-4xl">
        {notFound.title}
      </h1>
      <Link
        href={localizedHref(locale, "/")}
        className="mt-8 inline-flex h-11 items-center rounded-full bg-teal px-5 text-sm font-semibold whitespace-nowrap text-paper transition-colors hover:bg-teal-deep active:translate-y-px"
      >
        {notFound.homeLink}
      </Link>
    </main>
  );
}
