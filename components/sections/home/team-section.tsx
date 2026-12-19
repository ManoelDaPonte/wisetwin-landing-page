"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { Section } from "@/components/common/section";
import { Reveal } from "@/components/ui/reveal";

const members = [
	{ key: "gauthier", photo: "/image/team/gauthier.jpg" },
	{ key: "manoel", photo: "/image/team/manoel-2.jpg" },
	{ key: "mickael", photo: "/image/team/mickael.jpg" },
] as const;

export function TeamSection() {
	const t = useTranslations("team");

	return (
		<Section
			id="equipe"
			variant="default"
			header={{ title: t("title"), description: t("subtitle") }}
		>
			<div className="grid md:grid-cols-3 gap-5 lg:gap-6">
				{members.map((member, i) => (
					<Reveal key={member.key} delay={i * 0.1} className="h-full">
						<figure className="h-full rounded-2xl border border-border bg-card p-6">
							<div className="flex items-center gap-4">
								<div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-muted">
									<Image
										src={member.photo}
										alt={t(`members.${member.key}.name`)}
										fill
										className="object-cover object-[50%_25%] grayscale"
										sizes="80px"
									/>
								</div>
								<div>
									<p className="text-xl font-semibold">{t(`members.${member.key}.name`)}</p>
									<p className="text-sm text-secondary">{t(`members.${member.key}.role`)}</p>
								</div>
							</div>
							<figcaption className="mt-5 text-muted-foreground leading-relaxed">
								{t(`members.${member.key}.bio`)}
							</figcaption>
						</figure>
					</Reveal>
				))}
			</div>

			<Reveal delay={0.2}>
				<p className="mt-12 text-xl md:text-2xl font-medium max-w-2xl">
					{t("note")} <span className="text-secondary">{t("noteHighlight")}</span>
				</p>
			</Reveal>
		</Section>
	);
}
