"use client"

import { useState } from "react"
import { Github, Instagram, Mail, Twitter, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { useScrambleText } from "@/hooks/use-scramble-text"
import { DiscordIcon, SignalIcon, TelegramIcon, XIcon } from "@/components/custom-icons"

const socialLinks = [
  {
    name: "Twitter",
    icon: XIcon,
    href: "https://x.com/rearmar/",
    hoverText: "main twitter",
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://www.instagram.com/kizp/",
    hoverText: "instagram",
  },
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/torturado",
    hoverText: "github",
  },
]

const copyableLinks = [
  {
    name: "Discord",
    icon: DiscordIcon,
    value: "oyfg",
    hoverText: "discord (click to copy!)",
  },
  {
    name: "Signal",
    icon: SignalIcon,
    value: "@god.02",
    hoverText: "signal (click to copy!)",
  },
  {
    name: "Telegram",
    icon: TelegramIcon,
    value: "@escuchado",
    hoverText: "telegram (click to copy!)",
  },
  {
    name: "Email",
    icon: Mail,
    value: "expcalculator.cupped755@passinbox.com",
    hoverText: "email (click to copy!)",
  },
]

export function ProfileCard() {
  const [hoverText, setHoverText] = useState("")
  const [isHovering, setIsHovering] = useState(false)
  const [copiedItem, setCopiedItem] = useState<string | null>(null)
  const { toast } = useToast()

  const scrambledText = useScrambleText(hoverText, isHovering)

  const handleMouseEnter = (text: string) => {
    setHoverText(text)
    setIsHovering(true)
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
    setHoverText("")
  }

  const handleCopy = async (value: string, name: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedItem(name)
      toast({
        title: "Copied!",
        description: `${name} copied to clipboard`,
        duration: 2000,
      })
      setTimeout(() => setCopiedItem(null), 2000)
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again",
        variant: "destructive",
      })
    }
    handleMouseLeave()
  }

  return (
    <div className="flex flex-col items-center space-y-2">
      {/* Avatar */}
      <div className="relative group">
        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-primary/20 group-hover:border-primary/40 transition-colors duration-300">
          <img src="/avatar.jpg" alt="Profile picture" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 rounded-full bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Name with sparkle effect */}
      <h1 className="text-3xl font-bold text-primary sparkle-text">kizp</h1>

      {/* Social Links */}
      <div className="flex flex-wrap justify-center gap-1 max-w-xs sm:max-w-none">
        {/* External Links */}
        {socialLinks.map((link) => (
          <Button
            key={link.name}
            variant="ghost"
            size="icon"
            asChild
            className="text-primary hover:text-accent hover:bg-primary/10 transition-colors duration-200"
            onMouseEnter={() => handleMouseEnter(link.hoverText)}
            onMouseLeave={handleMouseLeave}
          >
            <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.name}>
              <link.icon size={24} />
            </a>
          </Button>
        ))}

        {/* Copyable Links */}
        {copyableLinks.map((link) => (
          <Button
            key={link.name}
            variant="ghost"
            size="icon"
            onClick={() => handleCopy(link.value, link.name)}
            className="text-primary hover:text-accent hover:bg-primary/10 transition-colors duration-200"
            onMouseEnter={() => handleMouseEnter(link.hoverText)}
            onMouseLeave={handleMouseLeave}
            aria-label={`Copy ${link.name}`}
          >
            {copiedItem === link.name ? <Check size={24} /> : <link.icon size={24} />}
          </Button>
        ))}
      </div>

      {/* Hover Text Display */}
      <div className="h-6 flex items-center justify-center">
        <span className="text-accent text-sm font-mono text-center whitespace-nowrap">{scrambledText}</span>
      </div>
    </div>
  )
}
