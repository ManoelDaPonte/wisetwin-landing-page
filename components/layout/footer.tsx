"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Linkedin, Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { THEMES, themeHref } from "@/lib/themes";

export function Footer() {
	const t = useTranslations();
	const currentYear = new Date().getFullYear();

	const navLinks = [
		{ label: t("nav.method"), href: "/#methode" },
		{ label: t("nav.references"), href: "/#references" },
		{ label: t("nav.team"), href: "/#equipe" },
		{ label: t("nav.territory"), href: "/#territoire" },
		{ label: t("nav.blog"), href: "/blog" },
	];

	const themeLinks = THEMES.map((theme) => ({
		label: t(`themes.${theme}.title`),
		href: themeHref(theme),
	}));

	const toolLinks = [
		{ label: t("tools.bricks.wisetrainer.title"), href: "/solutions/wisetrainer" },
		{ label: t("tools.bricks.wisetour.title"), href: "/solutions/wisetour" },
		{ label: t("tools.bricks.wisepaper.title"), href: "/solutions/wisepaper" },
		{ label: t("tools.wiseatlas.title"), href: "/solutions/wiseatlas" },
		{ label: t("tools.platform.title"), href: "/solutions/plateforme" },
	];

	const legalLinks = [
		{ label: t("footer.legal"), href: "/legal" },
		{ label: t("footer.privacy"), href: "/privacy" },
		{ label: t("footer.terms"), href: "/terms" },
	];

	return (
		<footer className="bg-muted/50 border-t">
			<div className="container mx-auto px-4 py-12">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
					<div className="lg:col-span-1">
						<Link href="/" className="inline-block mb-4">
							<Logo variant="wisetwin" width={150} height={40} className="h-10 w-auto" />
						</Link>
						<p className="text-sm text-muted-foreground mb-6 max-w-sm">
							{t("footer.description")}
						</p>
						<div className="flex items-center gap-3">
							<a
								href="https://www.linkedin.com/company/wise-twin"
								className="flex items-center justify-center size-9 rounded-full bg-background border hover:bg-accent transition-colors"
								target="_blank"
								rel="noopener noreferrer"
								aria-label="LinkedIn"
							>
								<Linkedin className="size-5" />
							</a>
							<a
								href="mailto:contact@wisetwin.eu"
								className="flex items-center justify-center size-9 rounded-full bg-background border hover:bg-accent transition-colors"
								aria-label="Email"
							>
								<Mail className="size-5" />
							</a>
						</div>
					</div>

					<div>
						<h4 className="font-medium text-sm mb-4">{t("footer.themes")}</h4>
						<ul className="space-y-3">
							{themeLinks.map((link) => (
								<li key={link.href}>
									<Link
										href={link.href}
										className="text-sm text-muted-foreground hover:text-foreground transition-colors"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h4 className="font-medium text-sm mb-4">{t("footer.navigation")}</h4>
						<ul className="space-y-3">
							{navLinks.map((link, idx) => (
								<li key={idx}>
									<Link
										href={link.href}
										className="text-sm text-muted-foreground hover:text-foreground transition-colors"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h4 className="font-medium text-sm mb-4">{t("footer.tools")}</h4>
						<ul className="space-y-3">
							{toolLinks.map((link, idx) => (
								<li key={idx}>
									<Link
										href={link.href}
										className="text-sm text-muted-foreground hover:text-foreground transition-colors"
									>
										{link.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h4 className="font-medium text-sm mb-4">{t("footer.contact")}</h4>
						<ul className="space-y-3">
							<li>
								<a
									href="mailto:contact@wisetwin.eu"
									className="text-sm text-muted-foreground hover:text-foreground transition-colors"
								>
									contact@wisetwin.eu
								</a>
							</li>
							<li className="flex items-start gap-2 text-sm text-muted-foreground">
								<MapPin className="size-4 shrink-0 mt-0.5" />
								<span>
									Bâtiment EcosystèmeD
									<br />
									60 route du Pertuis du Môle
									<br />
									59140 Dunkerque
								</span>
							</li>
							<li>
								<Link
									href="/#contact"
									className="text-sm font-medium text-secondary hover:underline underline-offset-4"
								>
									{t("footer.quote")}
								</Link>
							</li>
						</ul>
					</div>
				</div>

				<div className="border-t pt-6">
					<div className="flex flex-col md:flex-row justify-between items-center gap-4">
						<div className="text-sm text-muted-foreground">
							© {currentYear} WiseTwin. {t("footer.rights")}
						</div>
						<div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
							{legalLinks.map((link, idx) => (
								<Link
									key={idx}
									href={link.href}
									className="text-xs text-muted-foreground hover:text-foreground transition-colors"
								>
									{link.label}
								</Link>
							))}
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
}
