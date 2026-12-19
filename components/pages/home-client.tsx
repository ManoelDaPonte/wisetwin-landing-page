"use client";

import {
	HeroSequence,
	TrustedBySection,
	TeamSection,
	ReferencesSection,
	MethodSection,
	ToolsSection,
	TerritorySection,
	ContactSection,
} from "@/components/sections";
import type { TestimonialVideos } from "@/lib/themes";

type Post = {
	title: string;
	publishedAt: string;
	slug: string;
	description: string;
	coverImage: string;
	readingTime: number;
};

// Home allégée (branche feat/home-premium) : la séquence du cube remplace le hero,
// les convictions et les savoir-faire ; le blog n'est plus sur la home (menu + footer).
export default function HomeClient({ testimonialVideos }: {
	latestPosts: Post[];
	// Témoignages vidéo des références : public/videos/temoignages/<id>.mp4
	testimonialVideos: TestimonialVideos;
}) {
	return (
		<>
			<HeroSequence />
			<TrustedBySection />
			<ToolsSection />
			<MethodSection />
			<ReferencesSection videos={testimonialVideos} />
			<TeamSection />
			<TerritorySection />
			<ContactSection />
		</>
	);
}
