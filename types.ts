export interface Song {
	title: string;
	url: string;
}

export interface SongCategory {
	name: string;
	songs: Song[];
}

export interface Project {
	name: string;
	description: string;
	technologies: string[];
	link?: string;
	githubLink?: string;
}

export interface Cell {
	x: number;
	y: number;
	char: string;
	startTime: number;
}
