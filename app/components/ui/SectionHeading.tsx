interface SectionHeadingProps {
	/** Small uppercase label shown above the title. */
	eyebrow: string;
	title: string;
	/** Extra classes for the <h2>, typically its bottom margin. */
	titleClassName?: string;
}

export function SectionHeading({ eyebrow, title, titleClassName = "mb-12" }: SectionHeadingProps) {
	return (
		<>
			<p className="text-[var(--color-text-muted)] text-sm font-mono mb-4 tracking-widest uppercase">
				{eyebrow}
			</p>
			<h2 className={`text-[var(--color-text-primary)] text-4xl font-semibold leading-tight ${titleClassName}`}>
				{title}
			</h2>
		</>
	);
}
