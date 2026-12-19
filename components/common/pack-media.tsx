import Image from "next/image";
import { cn } from "@/lib/utils";
import { packImages, type PackKey, type Reference } from "@/lib/themes";

// Visuel d'un pack : photo recadrée, ou visuel vectoriel posé sur un fond sombre
export function PackImage({
	pack,
	alt,
	sizes,
	className,
	priority,
}: {
	pack: PackKey;
	alt: string;
	sizes: string;
	className?: string;
	priority?: boolean;
}) {
	const image = packImages[pack];
	return (
		<div
			className={cn(
				"relative overflow-hidden bg-muted",
				image.contain && "bg-gradient-to-br from-[#0f0b40] via-[#0a1a2a] to-[#04060f]",
				className
			)}
		>
			<Image
				src={image.src}
				alt={alt}
				fill
				priority={priority}
				className={image.contain ? "object-contain p-6" : "object-cover"}
				sizes={sizes}
			/>
		</div>
	);
}

// Logos des clients d'un pack : silhouettes blanches en mode sombre, comme le bandeau clients
export function ClientLogos({ clients, className }: { clients: Reference[]; className?: string }) {
	return (
		<div className={cn("flex flex-wrap items-center gap-x-6 gap-y-3", className)}>
			{clients.map((client) => (
				<Image
					key={client.id}
					src={client.logo}
					alt={client.name}
					width={120}
					height={40}
					className={cn(
						"h-6 w-auto object-contain opacity-80 dark:brightness-0 dark:invert",
						client.logoClassName
					)}
				/>
			))}
		</div>
	);
}
