import { GitHubIcon, LinkedInIcon, MailIcon } from "../icons";
import { Button } from "../ui/Button";
import { SectionWrapper } from "../ui/SectionWrapper";

const links = [
	{
		label: "GitHub",
		href: "https://github.com/Oggie112",
		icon: <GitHubIcon />,
		external: true,
	},
	{
		label: "LinkedIn",
		href: "https://www.linkedin.com/in/david-ogden-226398214",
		icon: <LinkedInIcon />,
		external: true,
	},
];

export function Contact() {
	return (
		<SectionWrapper id="contact">
			<div className="max-w-xl">
				<p className="text-[var(--color-text-muted)] text-sm font-mono mb-4 tracking-widest uppercase">
					Contact
				</p>
				<h2 className="text-[var(--color-text-primary)] text-4xl font-semibold mb-4 leading-tight">
					Get in touch
				</h2>
				<p className="text-[var(--color-text-secondary)] text-base leading-relaxed mb-10">
					I'm best reached my email, but feel free to connect with me on GitHub or LinkedIn as well.
				</p>

				<Button href="mailto:davidogden112@gmail.com" variant="sage" className="gap-3 mb-12">
					<MailIcon />
					Say hello
				</Button>

				<div className="flex gap-6">
					{links.map(({ label, href, icon, external }) => (
						<a
							key={label}
							href={href}
							target={external ? "_blank" : undefined}
							rel={external ? "noopener noreferrer" : undefined}
							className="flex items-center gap-2 text-[var(--color-text-muted)] hover:text-[var(--color-green-mist)] transition-colors duration-200 text-sm"
						>
							{icon}
							{label}
						</a>
					))}
				</div>
			</div>
		</SectionWrapper>
	);
}
