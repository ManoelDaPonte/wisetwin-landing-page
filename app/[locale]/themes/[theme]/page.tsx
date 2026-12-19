import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import ThemeClient from "@/components/pages/theme-client";
import { JsonLd } from "@/components/seo/json-ld";
import { THEMES, type ThemeKey } from "@/lib/themes";
import { themeJsonLd, themePageMetadata } from "@/lib/theme-seo";
import { getTestimonialVideos } from "@/lib/testimonial-videos";

type Params = Promise<{ locale: string; theme: string }>;

function isTheme(value: string): value is ThemeKey {
	return (THEMES as readonly string[]).includes(value);
}

export const dynamicParams = false;

export function generateStaticParams() {
	return THEMES.map((theme) => ({ theme }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
	const { locale, theme } = await params;
	if (!isTheme(theme)) return {};
	return themePageMetadata(theme, locale);
}

export default async function ThemePage({ params }: { params: Params }) {
	const { locale, theme } = await params;
	if (!isTheme(theme)) notFound();

	const t = await getTranslations({ locale, namespace: "themes" });
	const videos = await getTestimonialVideos();
	const [breadcrumb, service] = themeJsonLd(
		theme,
		locale,
		t(`${theme}.title`),
		t(`${theme}.metaDescription`)
	);

	return (
		<>
			<JsonLd data={breadcrumb} />
			<JsonLd data={service} />
			<ThemeClient theme={theme} videos={videos} />
		</>
	);
}
