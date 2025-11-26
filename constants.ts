import { Project } from "./types";

export const PROJECTS: Project[] = [
	{
		name: "vllm-webui",
		description:
			"Terminal-style web interface to interact with vLLM, including chat, OCR, and search.",
		technologies: ["TypeScript", "Next.js", "Tailwind CSS", "vLLM"],
		link: "https://github.com/torturado/vllm-webui",
	},
	{
		name: "json-to-toon",
		description:
			"Web converter between JSON and TOON (Token-Oriented Object Notation) focused on ease of use.",
		technologies: ["Astro", "TypeScript"],
		link: "https://github.com/torturado/json-to-toon",
	},
	{
		name: "instagrid2025",
		description:
			"Tool to split images and preview Instagram grids in 3:4 format.",
		technologies: ["Python"],
		link: "https://github.com/torturado/instagrid2025",
	},
	{
		name: "instagram-crop",
		description:
			"Instagram grid splitter implemented in Go with a fast and simple approach.",
		technologies: ["Go"],
		link: "https://github.com/torturado/instagram-crop",
	},
	{
		name: "discord-ia-conversacional",
		description:
			"Discord bot for automatic conversations and intelligent functions.",
		technologies: ["Python"],
		link: "https://github.com/torturado/discord-ia-conversacional",
	},
	{
		name: "this website",
		description:
			"Personal site that presents information, profile, and developed work, with a clear and modern design.",
		technologies: ["TypeScript", "React", "Vite", "Tailwind CSS"],
		link: "https://github.com/torturado/portfolio",
	},
];

export const CHARS = "*!$%&/()=?¡¿.:;#@";
