"use client"

import { useState, useEffect, Suspense } from "react"
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ProfileCard } from "@/components/profile-card"
import { Projects } from "@/components/projects"
import { SongSelector } from "@/components/song-selector"
import { MusicPlayer } from "@/components/music-player"
import { MatrixCanvas } from "@/components/matrix-canvas"
import { useKeyboardNavigation } from "@/hooks/use-keyboard-navigation"
import { AnimationProvider } from "@/components/animation-provider"
import { useTilt } from "@/hooks/use-tilt"

const SLIDES = [
  { id: "profile", label: "Profile" },
  { id: "projects", label: "Projects" },
] as const

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  )
}

function SlideContent({
  activeIndex,
  isTransitioning,
  onSongSelect,
}: {
  activeIndex: number
  isTransitioning: boolean
  onSongSelect: (url: string) => void
}) {
  switch (activeIndex) {
    case 0:
      return <ProfileCard />
    case 1:
      return <Projects isTransitioning={isTransitioning} />
    case 2:
      return <SongSelector onSongSelect={onSongSelect} />
    default:
      return null
  }
}

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [selectedSong, setSelectedSong] = useState("/morethanfriends.mp3")
  const [isLoaded, setIsLoaded] = useState(false)
  const tiltRef = useTilt<HTMLDivElement>()

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const goToSlide = (index: number) => {
    if (isTransitioning || index === activeIndex) return

    setIsTransitioning(true)
    setActiveIndex(index)

    setTimeout(() => {
      setIsTransitioning(false)
    }, 400)
  }

  const nextSlide = () => {
    goToSlide((activeIndex + 1) % SLIDES.length)
  }

  const prevSlide = () => {
    goToSlide((activeIndex - 1 + SLIDES.length) % SLIDES.length)
  }

  useKeyboardNavigation({
    onNext: nextSlide,
    onPrev: prevSlide,
    onSelect: (index) => goToSlide(index),
    maxIndex: SLIDES.length - 1,
  })

  if (!isLoaded) {
    return <LoadingSpinner />
  }

  return (
    <AnimationProvider>
      <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
        <Suspense fallback={<div />}>
          <MatrixCanvas />
        </Suspense>

        <div className="relative w-full max-w-lg z-10">
          {/* Navigation Buttons */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 flex justify-between -mx-4 sm:-mx-8 lg:-mx-16 pointer-events-none">
            <Button
              onClick={prevSlide}
              disabled={isTransitioning}
              size="icon"
              variant="ghost"
              className="pointer-events-auto bg-glass hover:bg-glass/80 border border-primary/20 backdrop-blur-sm"
              aria-label={`Go to ${SLIDES[(activeIndex - 1 + SLIDES.length) % SLIDES.length].label}`}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <Button
              onClick={nextSlide}
              disabled={isTransitioning}
              size="icon"
              variant="ghost"
              className="pointer-events-auto bg-glass hover:bg-glass/80 border border-primary/20 backdrop-blur-sm"
              aria-label={`Go to ${SLIDES[(activeIndex + 1) % SLIDES.length].label}`}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Main Content Card */}
          <Card
            ref={tiltRef}
            style={{ transformStyle: "preserve-3d" }}
            className="bg-glass border-primary/20 backdrop-blur-sm shadow-2xl"
          >
            <div className="p-8">
              <div className="mb-3 flex items-center justify-center">
                <SlideContent
                  activeIndex={activeIndex}
                  isTransitioning={isTransitioning}
                  onSongSelect={setSelectedSong}
                />
              </div>

              {/* Music Player */}
              <div className="pt-6 border-t border-primary/10">
                <MusicPlayer selectedSong={selectedSong} />
              </div>
            </div>
          </Card>

          {/* Slide Indicators */}
          <div className="flex justify-center space-x-3 mt-6">
            {SLIDES.map((slide, index) => (
              <Button
                key={slide.id}
                onClick={() => goToSlide(index)}
                disabled={isTransitioning}
                variant="ghost"
                size="sm"
                className={`h-8 px-3 text-xs transition-all duration-200 ${
                  index === activeIndex
                    ? "bg-primary/20 text-primary border border-primary/30"
                    : "text-primary/60 hover:text-primary/80 hover:bg-primary/10"
                }`}
                aria-label={`Go to ${slide.label}`}
                aria-current={index === activeIndex ? "page" : undefined}
              >
                {slide.label}
              </Button>
            ))}
          </div>

        </div>
      </div>
    </AnimationProvider>
  )
}
