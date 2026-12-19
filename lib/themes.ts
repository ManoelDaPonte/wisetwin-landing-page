import {
	BadgeCheck,
	Cuboid,
	FileText,
	Footprints,
	Gauge,
	LayoutGrid,
	Map,
	Megaphone,
	ShieldCheck,
	Wrench,
	type LucideIcon,
} from "lucide-react";

// Source unique des liens entre thèmes, packs, produits et références clients.
// Les textes vivent dans messages/*.json : `themes.<thème>` pour les pages thème,
// `method.packages.items.<pack>` pour les cartes de packs.

export const THEMES = ["securite", "maintenance", "production", "qualite", "communication"] as const;
export type ThemeKey = (typeof THEMES)[number];

// Un pack par thème, plus le programme site qui les combine (mis en avant, en dernier)
export const PACKS = [...THEMES, "site"] as const;
export type PackKey = (typeof PACKS)[number];

export const themeIcons: Record<ThemeKey, LucideIcon> = {
	securite: ShieldCheck,
	maintenance: Wrench,
	production: Gauge,
	qualite: BadgeCheck,
	communication: Megaphone,
};

export function themeHref(theme: ThemeKey) {
	return `/themes/${theme}`;
}

// Visuel de chaque pack (et du hero de la page thème). `contain` : visuel vectoriel posé
// sur un fond sombre plutôt que recadré.
export const packImages: Record<PackKey, { src: string; contain?: boolean }> = {
	securite: { src: "/image/packs/securite.webp" },
	maintenance: { src: "/image/packs/maintenance.webp" },
	// Illustration provisoire, à remplacer par une capture de simulateur de conduite
	production: { src: "/image/packs/production.webp" },
	qualite: { src: "/image/formation-industrielle-automatisee.svg", contain: true },
	communication: { src: "/image/packs/communication.webp" },
	site: { src: "/image/packs/programme-site.webp" },
};

// Produits : titres et accroches dans le namespace `tools`
export const PRODUCTS = ["wisetrainer", "wisetour", "wisepaper", "wiseatlas", "plateforme"] as const;
export type ProductKey = (typeof PRODUCTS)[number];

export const productInfo: Record<
	ProductKey,
	{ href: string; icon: LucideIcon; titleKey: string; tagKey: string; descriptionKey: string }
> = {
	wisetrainer: {
		href: "/solutions/wisetrainer",
		icon: Cuboid,
		titleKey: "tools.bricks.wisetrainer.title",
		tagKey: "tools.bricks.wisetrainer.tag",
		descriptionKey: "tools.bricks.wisetrainer.description",
	},
	wisetour: {
		href: "/solutions/wisetour",
		icon: Footprints,
		titleKey: "tools.bricks.wisetour.title",
		tagKey: "tools.bricks.wisetour.tag",
		descriptionKey: "tools.bricks.wisetour.description",
	},
	wisepaper: {
		href: "/solutions/wisepaper",
		icon: FileText,
		titleKey: "tools.bricks.wisepaper.title",
		tagKey: "tools.bricks.wisepaper.tag",
		descriptionKey: "tools.bricks.wisepaper.description",
	},
	wiseatlas: {
		href: "/solutions/wiseatlas",
		icon: Map,
		titleKey: "tools.wiseatlas.title",
		tagKey: "tools.wiseatlas.tag",
		descriptionKey: "tools.wiseatlas.description",
	},
	plateforme: {
		href: "/solutions/plateforme",
		icon: LayoutGrid,
		titleKey: "tools.platform.title",
		tagKey: "tools.platform.tag",
		descriptionKey: "tools.platform.description",
	},
};

// Outils mobilisés par chaque thème (ordre d'affichage sur la page thème)
export const themeProducts: Record<ThemeKey, ProductKey[]> = {
	securite: ["wisetour", "wisetrainer", "wisepaper", "plateforme"],
	maintenance: ["wisetrainer", "wisepaper", "plateforme"],
	production: ["wisetrainer", "wisepaper", "plateforme"],
	qualite: ["wisepaper", "wisetrainer", "plateforme"],
	communication: ["wiseatlas", "wisetour"],
};

// Inverse : les thèmes servis par un produit (chips « Utilisé pour » des pages produit)
export function productThemes(product: ProductKey): ThemeKey[] {
	return THEMES.filter((theme) => themeProducts[theme].includes(product));
}

// Références clients. Témoignage vidéo : déposer public/videos/temoignages/<id>.mp4
// (et en option <id>.jpg comme vignette), il apparaît tout seul sur la home et la page thème.
export type Reference = {
	id: string;
	name: string;
	logo: string;
	logoClassName?: string;
	packs: PackKey[];
};

export const REFERENCES: Reference[] = [
	{ id: "afpa", name: "AFPA", logo: "/logos/afpa-seeklogo.svg", logoClassName: "h-8", packs: ["site"] },
	{ id: "agc", name: "AGC", logo: "/logos/AGC_Logo.svg", packs: ["securite"] },
	{ id: "exotec", name: "Exotec", logo: "/logos/exotec-logo.svg", logoClassName: "h-4", packs: ["securite"] },
	{
		id: "aluminium-dunkerque",
		name: "Aluminium Dunkerque",
		logo: "/logos/aluminium-dunkerque.png",
		logoClassName: "h-10",
		packs: ["communication"],
	},
	{ id: "ecosysteme-d", name: "Écosystème D", logo: "/logos/ecosysteme-d.png", logoClassName: "h-7", packs: ["communication"] },
];

export function packReferences(pack: PackKey) {
	return REFERENCES.filter((ref) => ref.packs.includes(pack));
}

export type TestimonialVideos = Record<string, { src: string; poster?: string }>;
