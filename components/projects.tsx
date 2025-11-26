import { ExternalLink, Github } from 'lucide-react';
import React from 'react';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import { useScramble } from './useScramble';

interface ProjectCardProps {
  project: Project;
  isTransitioning: boolean;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, isTransitioning, index }) => {
  const name = useScramble(project.name, isTransitioning);
  const desc = useScramble(project.description, isTransitioning, 25);

  return (
    <div
      className="project-card"
      style={{
        animation: `fadeInUp 0.5s ease-out forwards`,
        animationDelay: `${index * 100 + 200}ms`
      }}
    >
      <div className="project-header">
        <h3 className="project-title">{name}</h3>
        <div className="project-links">
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="icon-link">
              <ExternalLink size={16} />
            </a>
          )}
          {project.githubLink && (
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="icon-link">
              <Github size={16} />
            </a>
          )}
        </div>
      </div>

      <p className="project-desc">{desc}</p>

      <div className="tech-tags">
        {project.technologies.map((tech, i) => (
          <span key={i} className="tech-tag">
            {useScramble(tech, isTransitioning)}
          </span>
        ))}
      </div>
    </div>
  );
};

interface ProjectsProps {
  isTransitioning: boolean;
}

const Projects: React.FC<ProjectsProps> = ({ isTransitioning }) => {
  const title = useScramble("projects", isTransitioning);

  return (
    <div className="projects-wrapper">
      <h2 className="projects-header">
        {title}
      </h2>
      <div className="projects-list">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={i} index={i} project={p} isTransitioning={isTransitioning} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
