import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState } from "react";
import Background from "../components/Background";
import Profile from "../components/Profile";
import Projects from "../components/Projects";

const SLIDE_COUNT = 2;

const App: React.FC = () => {
	const [activeIndex, setActiveIndex] = useState(0);
	const [isTransitioning, setIsTransitioning] = useState(false);

	const handleSlideChange = (newIndex: number) => {
		if (isTransitioning) return;
		setIsTransitioning(true);
		setActiveIndex(newIndex);
		setTimeout(() => setIsTransitioning(false), 400);
	};

	const nextSlide = () => handleSlideChange((activeIndex + 1) % SLIDE_COUNT);
	const prevSlide = () =>
		handleSlideChange((activeIndex - 1 + SLIDE_COUNT) % SLIDE_COUNT);

	return (
		<div className="layout-container">
			{/* CRT Overlay */}
			<div className="scanlines"></div>

			{/* Background Effect */}
			<Background />

			{/* Main Content */}
			<div className="main-content-wrapper">
				{/* Navigation Buttons */}
				<div className="nav-overlay">
					<button
						onClick={prevSlide}
						disabled={isTransitioning}
						className="nav-btn"
						aria-label="Previous slide"
					>
						<ChevronLeft size={24} />
					</button>
					<button
						onClick={nextSlide}
						disabled={isTransitioning}
						className="nav-btn"
						aria-label="Next slide"
					>
						<ChevronRight size={24} />
					</button>
				</div>

				{/* Content Box */}
				<div className="terminal-panel">
					{/* Header Decor */}
					<div className="panel-header-line" />

					<div
						className={`panel-content ${
							isTransitioning ? "transitioning" : ""
						}`}
					>
						{activeIndex === 0 && <Profile />}
						{activeIndex === 1 && (
							<Projects isTransitioning={isTransitioning} />
						)}
					</div>

					{/* Footer / Dots */}
					<div className="pagination-footer">
						{[...Array(SLIDE_COUNT)].map((_, i) => (
							<button
								key={i}
								onClick={() => handleSlideChange(i)}
								disabled={isTransitioning}
								className={`pagination-dot ${
									i === activeIndex ? "active" : "inactive"
								}`}
								aria-label={`Go to slide ${i + 1}`}
							/>
						))}
					</div>
				</div>
			</div>

			{/* Site Footer */}
			<footer className="site-footer">
				<p>
					inspired in{" "}
					<a
						href="https://misleadi.ng"
						target="_blank"
						rel="noopener noreferrer"
					>
						https://misleadi.ng
					</a>
				</p>
			</footer>
		</div>
	);
};

export default App;
