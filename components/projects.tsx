"use client"

import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useScrambleText } from "@/hooks/use-scramble-text"

const projectData = [
  {
    name: "instagram crop",
    description:
      "a command line tool written in Go to split images into multiple tiles to create a panoramic grid effect on instagram profiles. features automatic image processing and customizable grid layouts.",
    technologies: ["Go", "Python"],
    link: "#",
    githubLink: "https://github.com/torturado/instagram-crop",
    status: "Active",
  },
]

interface ProjectItemProps {
  project: (typeof projectData)[0]
  scramble: boolean
}

function ProjectItem({ project, scramble }: ProjectItemProps) {
  const name = useScrambleText(project.name, scramble)
  const description = useScrambleText(project.description, scramble)
  const technologies = project.technologies.map((tech, index) => (
    <Badge
      key={index}
      variant="outline"
      className="text-xs bg-primary/5 text-primary border-primary/20 hover:bg-primary/10 transition-colors duration-200"
    >
      {tech}
    </Badge>
  ))

  return (
    <Card className="bg-glass border-primary/10 hover:border-primary/30 transition-all duration-300 group">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <CardTitle className="text-primary group-hover:text-accent transition-colors duration-200">
              {name}
            </CardTitle>
            <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
              {project.status}
            </Badge>
          </div>
        </div>
        <CardDescription className="text-primary/70">{description}</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {/* Technologies */}
          <div className="flex flex-wrap gap-2">{technologies}</div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            {project.link && project.link !== "#" && (
              <Button
                variant="outline"
                size="sm"
                asChild
                className="border-primary/20 text-primary hover:bg-primary/10 hover:border-primary/40 bg-transparent"
              >
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <ExternalLink size={14} />
                  View Project
                </a>
              </Button>
            )}

            {project.githubLink && project.githubLink !== "#" && (
              <Button variant="ghost" size="sm" asChild className="text-accent hover:text-accent/80 hover:bg-accent/10">
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Github size={14} />
                  Code
                </a>
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

interface ProjectsProps {
  isTransitioning: boolean
}

export function Projects({ isTransitioning }: ProjectsProps) {
  const title = useScrambleText("Projects", isTransitioning)

  return (
    <div className="w-full max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center text-primary">{title}</h2>

      <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2 scrollbar">
        {projectData.map((project, index) => (
          <ProjectItem key={index} project={project} scramble={isTransitioning} />
        ))}
      </div>
    </div>
  )
}
