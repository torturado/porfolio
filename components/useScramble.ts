import { useEffect, useRef, useState } from "react";

export const useScramble = (
	text: string,
	trigger: boolean = false,
	speed: number = 65
) => {
	const [scrambled, setScrambled] = useState(text);
	const intervalRef = useRef<number | null>(null);
	const chars =
		"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()[]";

	useEffect(() => {
		if (trigger) {
			let iteration = 0;
			const maxIterations = 5; // How many scrambles before settling

			setScrambled(text); // Reset

			intervalRef.current = window.setInterval(() => {
				if (iteration >= maxIterations) {
					setScrambled(text);
					if (intervalRef.current) clearInterval(intervalRef.current);
					return;
				}

				const newText = text
					.split("")
					.map((char) => {
						if (char === " ") return " ";
						return chars[Math.floor(Math.random() * chars.length)];
					})
					.join("");

				setScrambled(newText);
				iteration++;
			}, speed);
		} else {
			setScrambled(text);
		}

		return () => {
			if (intervalRef.current) clearInterval(intervalRef.current);
		};
	}, [text, trigger, speed]);

	return scrambled;
};
