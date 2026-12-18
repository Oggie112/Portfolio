import type { Project } from "../../content/projects";
import { projects } from "../../content/projects";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { ProjectModal } from "../ui/ProjectModal";
import { SectionWrapper } from "../ui/SectionWrapper";
import { ExternalLinkIcon, GitHubIcon } from "../icons";

interface ProjectCardProps {
	project: Project;
	onOpen: (project: Project) => void;
}

function ProjectCard({ project, onOpen }: ProjectCardProps) {
	const { title, tagline, tags, year, url, repo } = project;
	return (
		<Card className="relative flex flex-col h-full hover:bg-[var(--color-green-moss)] hover:border-[var(--color-border)] transition-colors duration-500 overflow-hidden">
			<div className="flex-1">
				<div className="flex items-start justify-between gap-4 mb-3">
					<button
						onClick={() => onOpen(project)}
						aria-haspopup="dialog"
						className="text-left text-[var(--color-text-primary)] text-xl font-semibold after:absolute after:inset-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-green-sage)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-surface)] rounded-sm"
					>
						{title}
					</button>
					<span className="text-[var(--color-text-muted)] text-xs font-mono shrink-0 mt-1">
						{year}
					</span>
				</div>
				<p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mb-4">
					{tagline}
				</p>
				<div className="flex flex-wrap gap-2">
					{tags.map((tag) => (
						<Badge key={tag}>{tag}</Badge>
					))}
				</div>
			</div>

			{(url || repo) && (
				<div className="flex gap-4 mt-6 pt-4 border-t border-[var(--color-border-muted)]">
					{url && (
						<a
							href={url}
							target="_blank"
							rel="noopener noreferrer"
							className="relative flex items-center gap-1.5 text-[var(--color-text-muted)] text-xs hover:text-[var(--color-green-mist)] transition-colors duration-200 z-10"
						>
							<ExternalLinkIcon size={14} />
							Live
						</a>
					)}
					{repo && (
						<a
							href={repo}
							target="_blank"
							rel="noopener noreferrer"
							className="relative flex items-center gap-1.5 text-[var(--color-text-muted)] text-xs hover:text-[var(--color-green-mist)] transition-colors duration-200 z-10"
						>
							<GitHubIcon size={14} />
							Source
						</a>
					)}
				</div>
			)}
		</Card>
	);
}

interface ProjectsProps {
	selectedProject: Project | null;
	onOpen: (project: Project) => void;
	onClose: () => void;
}

export function Projects({ selectedProject, onOpen, onClose }: ProjectsProps) {
	const featured = projects.filter((p) => p.featured);
	const rest = projects.filter((p) => !p.featured);

	return (
		<SectionWrapper id="projects">
			<p className="text-[var(--color-text-muted)] text-sm font-mono mb-4 tracking-widest uppercase">
				My Work
			</p>
			<h2 className="text-[var(--color-text-primary)] text-4xl font-semibold mb-12 leading-tight">
				The goods...
			</h2>

			{featured.length > 0 && (
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
					{featured.map((project) => (
						<ProjectCard key={project.slug} project={project} onOpen={onOpen} />
					))}
				</div>
			)}

			{rest.length > 0 && (
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{rest.map((project) => (
						<ProjectCard key={project.slug} project={project} onOpen={onOpen} />
					))}
				</div>
			)}

			<ProjectModal project={selectedProject} onClose={onClose} />
		</SectionWrapper>
	);
}
