"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { productThemes, themeHref, themeIcons, type ProductKey } from "@/lib/themes";

// « Utilisé pour » : les thèmes (et donc les packs) qui s'appuient sur ce produit
export function ThemeChips({ product, className }: { product: ProductKey; className?: string }) {
	const t = useTranslations("themes");
	const themes = productThemes(product);
	if (themes.length === 0) return null;

	return (
		<div className={cn("flex flex-wrap items-center gap-2", className)}>
			<span className="text-xs uppercase tracking-[0.15em] text-muted-foreground mr-1">
				{t("common.usedFor")}
			</span>
			{themes.map((theme) => {
				const Icon = themeIcons[theme];
				return (
					<Link
						key={theme}
						href={themeHref(theme)}
						className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/80 px-3 py-1 text-xs font-medium hover:border-secondary/50 hover:text-secondary transition-colors"
					>
						<Icon className="size-3.5 text-secondary" />
						{t(`${theme}.title`)}
					</Link>
				);
			})}
		</div>
	);
}
