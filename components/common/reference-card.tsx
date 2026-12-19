"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { Reference, TestimonialVideos } from "@/lib/themes";
import { Play } from "lucide-react";

// Carte d'une référence client : logo et, si le fichier existe dans
// public/videos/temoignages/, le témoignage vidéo (ouvert dans une modale).
export function ReferenceCard({
	reference,
	videos,
}: {
	reference: Reference;
	videos: TestimonialVideos;
}) {
	const t = useTranslations("references");
	const [open, setOpen] = useState(false);
	const video = videos[reference.id];

	return (
		<figure className="h-full rounded-2xl border border-border bg-card overflow-hidden flex flex-col">
			{video && (
				<button
					type="button"
					onClick={() => setOpen(true)}
					aria-label={`${t("watchCta")} : ${reference.name}`}
					className="group relative block aspect-video w-full bg-gradient-to-br from-[#0f0b40] via-[#0a1a2a] to-[#04060f]"
				>
					{video.poster && (
						<Image src={video.poster} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
					)}
					<span className="absolute inset-0 bg-black/25" />
					<span className="absolute top-3 left-3 text-[10px] uppercase tracking-wider text-white bg-black/50 border border-white/20 px-2 py-0.5 rounded-full">
						{t("videoBadge")}
					</span>
					<span className="absolute inset-0 flex items-center justify-center">
						<span className="size-14 rounded-full bg-white/95 flex items-center justify-center shadow-xl transition-transform duration-300 group-hover:scale-110">
							<Play className="size-6 text-[#0f0b40] fill-[#0f0b40] translate-x-0.5" />
						</span>
					</span>
				</button>
			)}

			<figcaption className={cn("flex-1 flex flex-col p-6", !video && "justify-center")}>
				<div className="h-10 flex items-center">
					<Image
						src={reference.logo}
						alt={reference.name}
						width={140}
						height={48}
						className={cn(
							"h-7 w-auto object-contain dark:brightness-0 dark:invert",
							reference.logoClassName
						)}
					/>
				</div>
				{video && (
					<button
						type="button"
						onClick={() => setOpen(true)}
						className="mt-4 w-fit text-sm text-muted-foreground hover:text-foreground transition-colors"
					>
						{t("watchCta")}
					</button>
				)}
			</figcaption>

			{video && (
				<Dialog open={open} onOpenChange={setOpen}>
					<DialogContent className="max-w-3xl p-0 overflow-hidden border-border bg-black">
						<DialogTitle className="sr-only">{reference.name}</DialogTitle>
						{open && (
							<video
								src={video.src}
								poster={video.poster}
								controls
								autoPlay
								playsInline
								className="aspect-video w-full bg-black object-contain"
							/>
						)}
					</DialogContent>
				</Dialog>
			)}
		</figure>
	);
}
