"use client";

import { useTranslations } from "next-intl";
import { Section } from "@/components/common/section";
import { ReferenceCard } from "@/components/common/reference-card";
import { Reveal } from "@/components/ui/reveal";
import { REFERENCES, type TestimonialVideos } from "@/lib/themes";

// Références clients et pack choisi. Un témoignage vidéo s'ajoute en déposant
// public/videos/temoignages/<id>.mp4 (voir REFERENCES dans lib/themes.ts).
export function ReferencesSection({ videos }: { videos: TestimonialVideos }) {
	const t = useTranslations("references");
	// Les références avec vidéo passent devant
	const references = [...REFERENCES].sort((a, b) => Number(!!videos[b.id]) - Number(!!videos[a.id]));

	return (
		<Section
			id="references"
			variant="muted"
			header={{
				eyebrow: t("eyebrow"),
				title: t("title"),
				description: t("subtitle"),
				centered: true,
			}}
		>
			<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
				{references.map((reference, i) => (
					<Reveal key={reference.id} delay={i * 0.08} className="h-full">
						<ReferenceCard reference={reference} videos={videos} />
					</Reveal>
				))}
			</div>
		</Section>
	);
}
