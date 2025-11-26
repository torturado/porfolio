"use client"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, Volume2, VolumeX } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent } from "@/components/ui/card"

interface MusicPlayerProps {
  selectedSong: string
}

export function MusicPlayer({ selectedSong }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("musicPlayerVolume")
      return saved ? Number.parseFloat(saved) : 0.5
    }
    return 0.5
  })
  const [isMuted, setIsMuted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [trackTitle, setTrackTitle] = useState("Select a song")

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = volume

    const handleLoadedData = () => {
      setDuration(audio.duration)
      setIsLoading(false)
    }

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
    }

    const handleEnded = () => {
      setIsPlaying(false)
      setCurrentTime(0)
    }

    const handleLoadStart = () => {
      setIsLoading(true)
    }

    audio.addEventListener("loadeddata", handleLoadedData)
    audio.addEventListener("timeupdate", handleTimeUpdate)
    audio.addEventListener("ended", handleEnded)
    audio.addEventListener("loadstart", handleLoadStart)

    return () => {
      audio.removeEventListener("loadeddata", handleLoadedData)
      audio.removeEventListener("timeupdate", handleTimeUpdate)
      audio.removeEventListener("ended", handleEnded)
      audio.removeEventListener("loadstart", handleLoadStart)
    }
  }, [])

  useEffect(() => {
    if (selectedSong) {
      setIsLoading(true)
      setTrackTitle(selectedSong.split("/").pop()?.replace(".mp3", "")?.replace(/%20/g, " ") || "Unknown Track")

      if (audioRef.current) {
        audioRef.current.src = selectedSong
        audioRef.current.load()
      }
    }
  }, [selectedSong])

  const handlePlayPause = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
    } else {
      audio.play()
    }
    setIsPlaying(!isPlaying)
  }

  const handleSeek = (value: number[]) => {
    const audio = audioRef.current
    if (audio && value[0] !== undefined) {
      const seekTime = (value[0] / 100) * duration
      audio.currentTime = seekTime
      setCurrentTime(seekTime)
    }
  }

  const handleVolumeChange = (value: number[]) => {
    if (value[0] !== undefined) {
      const newVolume = value[0] / 100
      if (audioRef.current) {
        audioRef.current.volume = newVolume
      }
      setVolume(newVolume)
      setIsMuted(newVolume === 0)
      localStorage.setItem("musicPlayerVolume", newVolume.toString())
    }
  }

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.volume = volume
        setIsMuted(false)
      } else {
        audioRef.current.volume = 0
        setIsMuted(true)
      }
    }
  }

  return (
    <Card className="bg-background/20 border-primary/10 backdrop-blur-sm">
      <CardContent className="p-4">
        {isLoading ? (
          <div className="flex items-center justify-center py-4">
            <div className="text-primary">Loading...</div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Track Info and Controls */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center overflow-hidden">
                <img src="/avatar.jpg" alt="Track artwork" className="w-full h-full object-cover" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-primary font-medium truncate">{trackTitle}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-accent text-sm">{formatTime(currentTime)}</span>
                  <Slider
                    value={[duration ? (currentTime / duration) * 100 : 0]}
                    onValueChange={handleSeek}
                    max={100}
                    step={1}
                    className="flex-1"
                  />
                  <span className="text-accent text-sm">{formatTime(duration)}</span>
                </div>
              </div>

              <Button
                onClick={handlePlayPause}
                size="icon"
                variant="ghost"
                className="text-primary hover:text-accent hover:bg-primary/10"
                disabled={isLoading}
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </Button>
            </div>

            {/* Volume Control */}
            <div className="flex items-center space-x-3">
              <Button
                onClick={toggleMute}
                size="icon"
                variant="ghost"
                className="text-accent hover:text-accent/80 hover:bg-accent/10"
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </Button>

              <Slider
                value={[isMuted ? 0 : volume * 100]}
                onValueChange={handleVolumeChange}
                max={100}
                step={1}
                className="flex-1"
              />
            </div>
          </div>
        )}

        <audio ref={audioRef} src={selectedSong} preload="metadata" crossOrigin="anonymous" />
      </CardContent>
    </Card>
  )
}
