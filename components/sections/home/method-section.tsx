"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Section } from "@/components/common/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";
import { ArrowRight, Check, PenLine, Puzzle } from "lucide-react";

const steps = ["diagnosis", "framing", "build", "deploy", "followup"] as const;

// Décalages verticaux façon événements posés sur un agenda
const offsets = ["lg:mt-2", "lg:mt-10", "lg:mt-4", "lg:mt-14", "lg:mt-6"] as const;

// La signature du devis se place entre le cadrage et la conception
const SIGNATURE_BEFORE = 2;

// Packs de formation par métier : volontairement sans prix (chiffrés au devis, ils évolueront).
// Le dernier (programme site) est mis en avant.
type Package = {
	name: string;
	audience: string;
	description: string;
	includes: string[];
};
const FEATURED_PACKAGE = 3;

// Visuel de chaque pack (même ordre que method.packages.items) : Sécurité, Maintenance,
// Production, Programme site. Production est une illustration provisoire, à remplacer par
// une capture de simulateur.
const packImages = [
	"/image/packs/securite.webp",
	"/image/packs/maintenance.webp",
	"/image/packs/production.webp",
	"/image/packs/programme-site.webp",
] as const;

// Références clients par pack (même ordre). Les packs sans référence n'affichent rien.
type Client = { name: string; logo: string; className?: string };
const packClients: Client[][] = [
	[
		{ name: "AGC", logo: "/logos/AGC_Logo.svg" },
		{ name: "Exotec", logo: "/logos/exotec-logo.svg", className: "h-4" },
	],
	[],
	[],
	[{ name: "AFPA", logo: "/logos/afpa-seeklogo.svg", className: "h-7" }],
];

function SignatureLabel({ label }: { label: string }) {
	return (
		<span className="inline-flex items-center gap-1.5 bg-red-500 text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full whitespace-nowrap shadow-md shadow-red-500/30">
			<PenLine className="size-3" />
			{label}
		</span>
	);
}

export function MethodSection() {
	const t = useTranslations("method");
	const packages = t.raw("packages.items") as Package[];

	return (
		<Section
			id="methode"
			variant="default"
			header={{
				eyebrow: t("eyebrow"),
				title: t("title"),
				description: t("subtitle"),
				centered: true,
			}}
		>
			<Reveal>
				<div className="rounded-3xl border border-border bg-card overflow-hidden">
					{/* Barre de titre façon agenda */}
					<div className="flex items-center gap-2 px-6 py-3.5 border-b border-border bg-muted/50">
						<div className="flex gap-1.5">
							<span className="size-2.5 rounded-full bg-border" />
							<span className="size-2.5 rounded-full bg-border" />
							<span className="size-2.5 rounded-full bg-secondary/60" />
						</div>
						<span className="flex-1 text-center text-xs text-muted-foreground font-mono">
							{t("calendarTitle")}
						</span>
					</div>

					{/* Vue semaine */}
					<div
						className="relative grid lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-border"
						style={{
							backgroundImage:
								"repeating-linear-gradient(to bottom, transparent 0, transparent 47px, color-mix(in oklab, var(--color-border) 45%, transparent) 47px, color-mix(in oklab, var(--color-border) 45%, transparent) 48px)",
						}}
					>
						{steps.map((step, i) => (
							<div key={step} className="relative">
								{/* Ligne rouge : signature du devis (desktop, sur la frontière de colonne) */}
								{i === SIGNATURE_BEFORE && (
									<>
										<div
											aria-hidden
											className="hidden lg:block absolute -left-px top-0 bottom-0 w-0.5 bg-red-500 z-10"
										>
											<span className="absolute -bottom-1.5 -left-[5px] size-3 rounded-full bg-red-500" />
										</div>
										{/* Version mobile : séparateur horizontal rouge */}
										<div className="lg:hidden relative flex items-center gap-3 px-5 pt-5 z-10">
											<span className="size-3 rounded-full bg-red-500 shrink-0" />
											<div className="h-0.5 flex-1 bg-red-500" />
											<SignatureLabel label={t("signature")} />
										</div>
									</>
								)}

								<div className="p-5 lg:p-6 lg:pb-16">
									{/* En-tête de colonne : le "jour" */}
									<p className="text-xs font-mono uppercase tracking-[0.15em] text-muted-foreground pb-3 mb-4 border-b border-border/60">
										{t(`steps.${step}.when`)}
									</p>

									{/* Événement */}
									<Reveal delay={i * 0.12} y={16}>
										<div
											className={cn(
												"rounded-xl bg-secondary/10 border border-secondary/15 border-l-4 border-l-secondary p-4 lg:p-5",
												"hover:bg-secondary/15 transition-colors",
												offsets[i]
											)}
										>
											<h3 className="font-semibold mb-1.5">
												{t(`steps.${step}.title`)}
											</h3>
											<p className="text-sm text-muted-foreground leading-relaxed">
												{t(`steps.${step}.description`)}
											</p>
										</div>
									</Reveal>
								</div>
							</div>
						))}
					</div>

					{/* Étiquette de signature, sous le tableau, alignée sur la ligne rouge */}
					<div className="hidden lg:block relative border-t border-border bg-muted/40 py-3">
						<div className="absolute left-[40%] -translate-x-1/2 top-1/2 -translate-y-1/2">
							<SignatureLabel label={t("signature")} />
						</div>
					</div>
				</div>
			</Reveal>

			{/* Packs de formation par métier, briques ajoutables ensuite */}
			<div className="mt-20 md:mt-24">
				<Reveal>
					<div className="mb-10 text-center">
						<h3 className="text-2xl md:text-3xl font-bold tracking-tight">{t("packages.title")}</h3>
						<p className="mt-3 text-muted-foreground">{t("packages.subtitle")}</p>
					</div>
				</Reveal>
				<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
					{packages.map((pack, i) => {
						const featured = i === FEATURED_PACKAGE;
						return (
							<Reveal key={pack.name} delay={i * 0.1} className="h-full">
								<div
									className={cn(
										"relative h-full rounded-2xl border bg-card flex flex-col",
										featured ? "border-secondary/50" : "border-border"
									)}
								>
									<div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl bg-muted">
										<Image
											src={packImages[i]}
											alt={pack.name}
											fill
											className="object-cover"
											sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
										/>
									</div>
									{featured && (
										<span className="absolute -top-3 left-7 z-10 text-[11px] font-semibold uppercase tracking-wider bg-secondary text-secondary-foreground px-3 py-1 rounded-full">
											{t("packages.featured")}
										</span>
									)}
									<div className="flex-1 flex flex-col p-7">
										<p className="text-sm text-secondary">{pack.audience}</p>
										<h4 className="mt-1 text-xl font-bold">{pack.name}</h4>
										<p className="mt-3 text-sm text-muted-foreground leading-relaxed">{pack.description}</p>
										<p className="mt-6 mb-3 text-xs uppercase tracking-[0.15em] text-muted-foreground">
											{t("packages.includesLabel")}
										</p>
										<ul className="space-y-2.5 mb-7">
											{pack.includes.map((line) => (
												<li key={line} className="flex gap-2.5 text-sm">
													<Check className="size-4 text-secondary shrink-0 mt-0.5" />
													<span>{line}</span>
												</li>
											))}
										</ul>
										<div className="mt-auto pt-5 border-t border-border">
											{packClients[i]?.length > 0 && (
												<div className="mb-5">
													<p className="mb-3 text-xs uppercase tracking-[0.15em] text-muted-foreground">
														{t("packages.clientsLabel")}
													</p>
													<div className="flex items-center gap-6">
														{packClients[i].map((client) => (
															<Image
																key={client.name}
																src={client.logo}
																alt={client.name}
																width={120}
																height={40}
																className={cn(
																	"h-6 w-auto object-contain opacity-80 dark:brightness-0 dark:invert",
																	client.className
																)}
															/>
														))}
													</div>
												</div>
											)}
											<Button variant={featured ? "default" : "outline"} className="w-full" asChild>
												<a href="#contact">
													{t("packages.cta")}
													<ArrowRight className="size-4 ml-2" />
												</a>
											</Button>
									</div>
									</div>
								</div>
							</Reveal>
						);
					})}
				</div>

				<Reveal delay={0.15}>
					<p className="mt-6 text-center text-sm text-muted-foreground">{t("packages.pricing")}</p>
				</Reveal>

				<Reveal delay={0.2}>
					<div className="mt-8 rounded-2xl border border-border bg-muted/50 p-6 md:p-7 flex flex-col md:flex-row md:items-center gap-5 md:gap-8">
						<div className="size-11 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
							<Puzzle className="size-5 text-secondary" />
						</div>
						<div className="flex-1">
							<p className="font-semibold">{t("packages.bricksTitle")}</p>
							<p className="mt-1 text-sm text-muted-foreground leading-relaxed">{t("packages.bricksText")}</p>
						</div>
						<Button variant="outline" className="w-fit shrink-0" asChild>
							<Link href="/solutions/plateforme#pricing">
								{t("packages.bricksCta")}
								<ArrowRight className="size-4 ml-2" />
							</Link>
						</Button>
					</div>
				</Reveal>
			</div>
		</Section>
	);
}
