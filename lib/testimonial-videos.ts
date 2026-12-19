import fs from "fs/promises";
import path from "path";
import { REFERENCES, type TestimonialVideos } from "@/lib/themes";

// Témoignages vidéo : public/videos/temoignages/<id de la référence>.mp4 (+ <id>.jpg en vignette)
const DIR = "videos/temoignages";

export async function getTestimonialVideos(): Promise<TestimonialVideos> {
	let files: string[] = [];
	try {
		files = await fs.readdir(path.join(process.cwd(), "public", DIR));
	} catch {
		return {};
	}
	const videos: TestimonialVideos = {};
	for (const ref of REFERENCES) {
		const video = files.find((f) => new RegExp(`^${ref.id}\\.(mp4|webm|m4v|mov)$`, "i").test(f));
		if (!video) continue;
		const poster = files.find((f) => new RegExp(`^${ref.id}\\.(jpe?g|png|webp)$`, "i").test(f));
		videos[ref.id] = {
			src: `/${DIR}/${video}`,
			poster: poster ? `/${DIR}/${poster}` : undefined,
		};
	}
	return videos;
}
