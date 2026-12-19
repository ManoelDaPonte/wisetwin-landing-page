import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { themeHref, type ThemeKey } from "@/lib/themes";

const BASE = "https://wisetwin.eu";

export async function themePageMetadata(theme: ThemeKey, locale: string): Promise<Metadata> {
	const t = await getTranslations({ locale, namespace: "themes" });
	const path = themeHref(theme);
	const url = `${BASE}/${locale}${path}`;

	return {
		title: t(`${theme}.metaTitle`),
		description: t(`${theme}.metaDescription`),
		openGraph: {
			title: t(`${theme}.metaTitle`),
			description: t(`${theme}.metaDescription`),
			type: "website",
			locale: locale === "fr" ? "fr_FR" : "en_US",
			url,
		},
		twitter: {
			card: "summary_large_image",
			title: t(`${theme}.metaTitle`),
			description: t(`${theme}.metaDescription`),
		},
		alternates: {
			canonical: url,
			languages: {
				fr: `${BASE}/fr${path}`,
				en: `${BASE}/en${path}`,
			},
		},
	};
}

// Fil d'Ariane + service proposé, pour que chaque thème soit compris comme une offre
export function themeJsonLd(theme: ThemeKey, locale: string, name: string, description: string) {
	const url = `${BASE}/${locale}${themeHref(theme)}`;
	return [
		{
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [
				{
					"@type": "ListItem",
					position: 1,
					name: locale === "fr" ? "Accueil" : "Home",
					item: `${BASE}/${locale}`,
				},
				{ "@type": "ListItem", position: 2, name, item: url },
			],
		},
		{
			"@context": "https://schema.org",
			"@type": "Service",
			name,
			description,
			url,
			serviceType: locale === "fr" ? "Formation professionnelle industrielle" : "Industrial vocational training",
			provider: { "@type": "Organization", name: "WiseTwin", url: BASE },
			areaServed: ["FR", "EU"],
		},
	];
}
