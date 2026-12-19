"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/common/section";
import { ClientLogos, PackImage } from "@/components/common/pack-media";
import { ReferenceCard } from "@/components/common/reference-card";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import {
	THEMES,
	packReferences,
	productInfo,
	themeHref,
	themeIcons,
	themeProducts,
	type TestimonialVideos,
	type ThemeKey,
} from "@/lib/themes";
import { ArrowRight, Check } from "lucide-react";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

// Grille de plan technique, même signature que les pages produits
const blueprintGrid = {
	backgroundImage:
		"linear-gradient(color-mix(in oklab, var(--color-border) 45%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in oklab, var(--color-border) 45%, transparent) 1px, transparent 1px)",
	backgroundSize: "44px 44px",
};

// Grille des outils selon leur nombre (2 à 4 par thème)
const productGrid: Record<number, string> = {
	2: "md:grid-cols-2",
	3: "md:grid-cols-3",
	4: "md:grid-cols-2 lg:grid-cols-4",
};

type Challenge = { title: string; description: string };
type Pack = { name: string; audience: string; description: string; includes: string[] };

export default function ThemeClient({ theme, videos }: { theme: ThemeKey; videos: TestimonialVideos }) {
	const t = useTranslations("themes");
	const tPack = useTranslations("method.packages");
	const tGlobal = useTranslations();
	const reduceMotion = useReducedMotion();
	const Icon = themeIcons[theme];
	const challenges = t.raw(`${theme}.challenges`) as Challenge[];
	const pack = tPack.raw(`items.${theme}`) as Pack;
	const references = packReferences(theme);
	// Les logos sont déjà dans le bloc pack : la section témoignages ne montre que les vidéos
	const testimonials = references.filter((reference) => videos[reference.id]);
	const otherThemes = THEMES.filter((other) => other !== theme);

	const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
	const item = reduceMotion
		? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
		: {
				hidden: { opacity: 0, y: 24 },
				show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
			};

	return (
		<>
			{/* Hero */}
			<div className="relative overflow-hidden border-b border-border bg-background">
				<div aria-hidden className="absolute inset-0" style={blueprintGrid} />
				<div aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
				<div className="container mx-auto max-w-7xl px-4 relative pt-36 pb-20 md:pt-44 md:pb-24">
					<div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
						<motion.div variants={container} initial="hidden" animate="show">
							<motion.div variants={item} className="flex items-center gap-3 mb-5">
								<span className="size-11 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
									<Icon className="size-5 text-secondary" />
								</span>
								<p className="text-xs font-mono uppercase tracking-[0.2em] text-secondary">
									{t("common.eyebrow")} · {t(`${theme}.title`)}
								</p>
							</motion.div>
							<motion.h1
								variants={item}
								className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] mb-6"
							>
								{t(`${theme}.headline`)}
							</motion.h1>
							<motion.p
								variants={item}
								className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-9"
							>
								{t(`${theme}.subtitle`)}
							</motion.p>
							<motion.div variants={item} className="flex flex-col sm:flex-row gap-4">
								<Button size="lg" className="h-12 px-7" asChild>
									<Link href="/#contact">
										{t("common.ctaQuote")}
										<ArrowRight className="size-4 ml-2" />
									</Link>
								</Button>
								<Button size="lg" variant="outline" className="h-12 px-7" asChild>
									<a href="#pack">{t("common.ctaPack")}</a>
								</Button>
							</motion.div>
						</motion.div>

						<motion.div
							initial={reduceMotion ? false : { opacity: 0, scale: 0.96, x: 24 }}
							animate={{ opacity: 1, scale: 1, x: 0 }}
							transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
						>
							<PackImage
								pack={theme}
								alt={t(`${theme}.title`)}
								priority
								className="aspect-[16/10] rounded-2xl border border-border shadow-2xl"
								sizes="(max-width: 1024px) 100vw, 50vw"
							/>
						</motion.div>
					</div>
				</div>
			</div>

			{/* Enjeux */}
			<Section
				variant="muted"
				header={{
					eyebrow: t("common.challengesEyebrow"),
					title: t("common.challengesTitle"),
				}}
			>
				<div className="grid md:grid-cols-3 gap-5">
					{challenges.map((challenge, i) => (
						<Reveal key={challenge.title} delay={i * 0.1} className="h-full">
							<div className="h-full bg-card border border-border rounded-2xl p-7">
								<p className="text-xs font-mono uppercase tracking-[0.2em] text-secondary mb-4">
									{String(i + 1).padStart(2, "0")}
								</p>
								<h3 className="text-xl font-bold mb-3">{challenge.title}</h3>
								<p className="text-sm text-muted-foreground leading-relaxed">{challenge.description}</p>
							</div>
						</Reveal>
					))}
				</div>
			</Section>

			{/* Le pack */}
			<Section id="pack" variant="default" className="scroll-mt-20">
				<Reveal>
					<div className="rounded-3xl border-2 border-secondary/40 bg-card p-8 md:p-12 grid lg:grid-cols-2 gap-10 lg:gap-16">
						<div className="flex flex-col">
							<p className="text-xs font-mono uppercase tracking-[0.2em] text-secondary mb-4">
								{t("common.packEyebrow")}
							</p>
							<h2 className="text-3xl md:text-4xl font-bold tracking-tight">{pack.name}</h2>
							<p className="mt-2 text-secondary">{pack.audience}</p>
							<p className="mt-5 text-lg text-muted-foreground leading-relaxed">{pack.description}</p>
							<p className="mt-5 text-sm text-muted-foreground">{tPack("subtitle")}</p>
							<div className="mt-auto pt-8">
								<Button size="lg" className="h-12 px-7" asChild>
									<Link href="/#contact">
										{t("common.ctaQuote")}
										<ArrowRight className="size-4 ml-2" />
									</Link>
								</Button>
								<p className="mt-4 text-xs text-muted-foreground">{tPack("pricing")}</p>
							</div>
						</div>
						<div>
							<p className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-4">
								{tPack("includesLabel")}
							</p>
							<ul className="space-y-4">
								{pack.includes.map((line) => (
									<li key={line} className="flex gap-3">
										<span className="size-6 rounded-full bg-secondary/15 flex items-center justify-center shrink-0">
											<Check className="size-3.5 text-secondary" />
										</span>
										<span>{line}</span>
									</li>
								))}
							</ul>
							{references.length > 0 && (
								<div className="mt-10 pt-6 border-t border-border">
									<p className="mb-4 text-xs uppercase tracking-[0.15em] text-muted-foreground">
										{tPack("clientsLabel")}
									</p>
									<ClientLogos clients={references} />
								</div>
							)}
						</div>
					</div>
				</Reveal>
			</Section>

			{/* Les outils mobilisés */}
			<Section
				variant="muted"
				header={{
					eyebrow: t("common.productsEyebrow"),
					title: t("common.productsTitle"),
					description: t("common.productsSubtitle"),
				}}
			>
				<div className={cn("grid gap-5", productGrid[themeProducts[theme].length] ?? "md:grid-cols-3")}>
					{themeProducts[theme].map((product, i) => {
						const info = productInfo[product];
						const ProductIcon = info.icon;
						return (
							<Reveal key={product} delay={i * 0.08} className="h-full">
								<Link
									href={info.href}
									className="group h-full flex flex-col bg-card border border-border rounded-2xl p-6 hover:border-secondary/40 transition-colors"
								>
									<span className="size-11 rounded-xl bg-secondary/10 flex items-center justify-center mb-5">
										<ProductIcon className="size-5 text-secondary" />
									</span>
									<p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
										{tGlobal(info.tagKey)}
									</p>
									<h3 className="mt-1 text-lg font-bold">{tGlobal(info.titleKey)}</h3>
									<p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">
										{tGlobal(info.descriptionKey)}
									</p>
									<span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-secondary">
										{t("common.discover")}
										<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
									</span>
								</Link>
							</Reveal>
						);
					})}
				</div>
			</Section>

			{/* Témoignages vidéo (public/videos/temoignages/<id>.mp4) */}
			{testimonials.length > 0 && (
				<Section variant="default" header={{ title: t("common.referencesTitle") }}>
					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
						{testimonials.map((reference, i) => (
							<Reveal key={reference.id} delay={i * 0.08} className="h-full">
								<ReferenceCard reference={reference} videos={videos} showPacks={false} />
							</Reveal>
						))}
					</div>
				</Section>
			)}

			{/* CTA + autres thèmes */}
			<Section variant={testimonials.length > 0 ? "muted" : "default"}>
				<Reveal>
					<div className="text-center max-w-2xl mx-auto">
						<h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t("common.ctaTitle")}</h2>
						<p className="mt-4 text-lg text-muted-foreground leading-relaxed">{t("common.ctaDescription")}</p>
						<Button size="lg" className="mt-8 h-12 px-7" asChild>
							<Link href="/#contact">
								{t("common.ctaQuote")}
								<ArrowRight className="size-4 ml-2" />
							</Link>
						</Button>
					</div>
				</Reveal>
				<Reveal delay={0.1}>
					<div className="mt-16 pt-10 border-t border-border">
						<p className="text-center text-xs uppercase tracking-[0.15em] text-muted-foreground mb-5">
							{t("common.otherThemes")}
						</p>
						<div className="flex flex-wrap justify-center gap-3">
							{otherThemes.map((other) => {
								const OtherIcon = themeIcons[other];
								return (
									<Link
										key={other}
										href={themeHref(other)}
										className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium hover:border-secondary/50 hover:text-secondary transition-colors"
									>
										<OtherIcon className="size-4 text-secondary" />
										{t(`${other}.title`)}
									</Link>
								);
							})}
						</div>
					</div>
				</Reveal>
			</Section>
		</>
	);
}
