import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Project } from "../../content/projects";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { CloseIcon, ExternalLinkIcon, GitHubIcon } from "../icons";
import { Badge } from "./Badge";

interface ProjectModalProps {
	project: Project | null;
	onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
	const closeButtonRef = useRef<HTMLButtonElement>(null);
	const previousFocusRef = useRef<HTMLElement | null>(null);
	const panelRef = useRef<HTMLDivElement>(null);

	useFocusTrap(panelRef, !!project);

	useEffect(() => {
		if (project) {
			previousFocusRef.current = document.activeElement as HTMLElement;
			closeButtonRef.current?.focus();
		} else {
			previousFocusRef.current?.focus();
		}
	}, [project]);

	useEffect(() => {
		if (!project) return;
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [project, onClose]);

	useEffect(() => {
		document.body.style.overflow = project ? "hidden" : "";
		return () => { document.body.style.overflow = ""; };
	}, [project]);

	return (
		<AnimatePresence>
			{project && (
				<>
					{/* Backdrop */}
					<motion.div
						key="backdrop"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.2 }}
						className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
						onClick={onClose}
					/>

					{/* Panel */}
					<motion.div
						ref={panelRef}
						key="panel"
						initial={{ opacity: 0, y: 24 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: 24 }}
						transition={{ duration: 0.25, ease: "easeOut" }}
						role="dialog"
						aria-modal="true"
						aria-labelledby="modal-title"
						className="fixed inset-x-0 bottom-0 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:top-[var(--nav-height)] md:bottom-auto z-40 w-full md:w-full md:max-w-2xl md:mt-8 bg-[var(--color-bg-surface)] border border-[var(--color-border-muted)] rounded-t-2xl md:rounded-2xl overflow-y-auto max-h-[85vh] md:max-h-[calc(100vh-var(--nav-height)-4rem)]"
						onClick={(e) => e.stopPropagation()}
					>
						<div className="p-8">
							{/* Header */}
							<div className="flex items-start justify-between gap-4 mb-6">
								<div>
									<p className="text-[var(--color-text-muted)] text-xs font-mono mb-1">
										{project.year}
									</p>
									<h2 id="modal-title" className="text-[var(--color-text-primary)] text-2xl font-semibold">
										{project.title}
									</h2>
									<p className="text-[var(--color-text-accent)] text-sm mt-1">
										{project.tagline}
									</p>
								</div>
								<button
									ref={closeButtonRef}
									onClick={onClose}
									aria-label="Close"
									className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors duration-200 shrink-0 mt-1"
								>
									<CloseIcon size={20} />
								</button>
							</div>

							{/* Description */}
							<p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mb-6">
								{project.description}
							</p>

							{/* Tags */}
							<div className="flex flex-wrap gap-2 mb-8">
								{project.tags.map((tag) => (
									<Badge key={tag}>{tag}</Badge>
								))}
							</div>

							{/* Links */}
							{(project.url || project.repo) && (
								<div className="flex gap-4 pt-6 border-t border-[var(--color-border-muted)]">
									{project.url && (
										<a
											href={project.url}
											target="_blank"
											rel="noopener noreferrer"
											className="flex items-center gap-2 text-[var(--color-text-secondary)] text-sm hover:text-[var(--color-green-mist)] transition-colors duration-200"
										>
											<ExternalLinkIcon size={14} />
											Live site
										</a>
									)}
									{project.repo && (
										<a
											href={project.repo}
											target="_blank"
											rel="noopener noreferrer"
											className="flex items-center gap-2 text-[var(--color-text-secondary)] text-sm hover:text-[var(--color-green-mist)] transition-colors duration-200"
										>
											<GitHubIcon size={14} />
											Source
										</a>
									)}
								</div>
							)}
						</div>
					</motion.div>
				</>
			)}
		</AnimatePresence>
	);
}
