"use client"

import { useState } from "react"
import { Play, Music } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

const playlists = [
  {
    name: "Juice WRLD",
    songs: [
      {
        title: "Designer (Karma)",
        url: "https://pub-9f67a7fe958c406ab336f0d24db0751f.r2.dev/Juice%20Wrld%20-%20%20Karma%20v1.0%20(emely).mp3",
      },
      { title: "No Hands", url: "https://pub-9f67a7fe958c406ab336f0d24db0751f.r2.dev/nohands.mp3" },
      { title: "Morning Again", url: "https://pub-9f67a7fe958c406ab336f0d24db0751f.r2.dev/morningagain.mp3" },
      { title: "Road Runner", url: "https://pub-9f67a7fe958c406ab336f0d24db0751f.r2.dev/roadrunner.mp3" },
      { title: "Empty Out Your Pockets", url: "https://pub-9f67a7fe958c406ab336f0d24db0751f.r2.dev/music.mp3" },
      { title: "Breathe (Rich Off Rap)", url: "https://pub-9f67a7fe958c406ab336f0d24db0751f.r2.dev/richoffrap.mp3" },
      { title: "Made It Work (OG)", url: "https://pub-9f67a7fe958c406ab336f0d24db0751f.r2.dev/madeitwork.wav" },
      { title: "Screamin", url: "https://pub-9f67a7fe958c406ab336f0d24db0751f.r2.dev/Screamin.mp3" },
      { title: "On The Regular", url: "https://pub-9f67a7fe958c406ab336f0d24db0751f.r2.dev/On%20The%20Regular.mp3" },
      {
        title: "My Story (Rule The Earth)",
        url: "https://pub-9f67a7fe958c406ab336f0d24db0751f.r2.dev/My%20Story%20(Rule%20The%20Earth).mp3",
      },
    ],
  },
  {
    name: "Yeat & Others",
    songs: [
      { title: "Yeat - Sleep Money", url: "https://pub-9f67a7fe958c406ab336f0d24db0751f.r2.dev/sleepmoney.mp3" },
      { title: "Yeat - Ex Still", url: "https://pub-9f67a7fe958c406ab336f0d24db0751f.r2.dev/exstill.mp3" },
      {
        title: "Yeat - Kranky",
        url: "https://pub-9f67a7fe958c406ab336f0d24db0751f.r2.dev/yeat%2C%20lil%20uzi%20vert%20-%20kranky.wav",
      },
      {
        title: "Yeat - Dëmon",
        url: "https://pub-9f67a7fe958c406ab336f0d24db0751f.r2.dev/yeat%20D%C3%ABmon%20(prod%20rision).mp3",
      },
    ],
  },
]

interface SongSelectorProps {
  onSongSelect: (url: string) => void
}

export function SongSelector({ onSongSelect }: SongSelectorProps) {
  const [activePlaylist, setActivePlaylist] = useState(playlists[0])

  return (
    <div className="w-full max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-primary mb-6 text-center">Music Collection</h2>

      {/* Playlist Tabs */}
      <div className="flex space-x-1 mb-6 bg-primary/5 rounded-lg p-1">
        {playlists.map((playlist) => (
          <Button
            key={playlist.name}
            onClick={() => setActivePlaylist(playlist)}
            variant={activePlaylist?.name === playlist.name ? "default" : "ghost"}
            className={`flex-1 transition-all duration-200 ${
              activePlaylist?.name === playlist.name
                ? "bg-primary/20 text-primary shadow-sm"
                : "text-primary/60 hover:text-primary/80 hover:bg-primary/10"
            }`}
          >
            <Music className="w-4 h-4 mr-2" />
            {playlist.name}
          </Button>
        ))}
      </div>

      {/* Song List */}
      <Card className="bg-glass border-primary/10">
        <CardHeader>
          <CardTitle className="text-primary flex items-center justify-between">
            {activePlaylist?.name}
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              {activePlaylist?.songs.length} tracks
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-80">
            <div className="space-y-2">
              {activePlaylist?.songs.map((song, index) => (
                <Button
                  key={index}
                  onClick={() => onSongSelect(song.url)}
                  variant="ghost"
                  className="w-full justify-between p-4 h-auto text-left hover:bg-primary/10 group transition-all duration-200"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center text-primary/70 group-hover:text-primary group-hover:bg-primary/20 transition-colors duration-200">
                      {index + 1}
                    </div>
                    <span className="text-primary/70 group-hover:text-primary transition-colors duration-200">
                      {song.title}
                    </span>
                  </div>
                  <Play className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-accent" />
                </Button>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
