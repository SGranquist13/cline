import { VSCodeLink } from "@vscode/webview-ui-toolkit/react"
import Section from "../Section"

interface AboutSectionProps {
	version: string
	renderSectionHeader: (tabId: string) => JSX.Element | null
}
const AboutSection = ({ version, renderSectionHeader }: AboutSectionProps) => {
	return (
		<div>
			{renderSectionHeader("about")}
			<Section>
				<div className="flex px-4 flex-col gap-2">
					<h2 className="text-lg font-semibold">vbuild v{version}</h2>
					<p>
						An AI assistant that can use your CLI and Editor. vbuild can handle complex software development tasks
						step-by-step with tools that let it create & edit files, explore large projects, use the browser, and
						execute terminal commands (after you grant permission).
					</p>

					<h3 className="text-md font-semibold">Community & Support</h3>
					<p>
						<VSCodeLink href="https://x.com/vbuild">X</VSCodeLink>
						{" • "}
						<VSCodeLink href="https://discord.gg/vbuild">Discord</VSCodeLink>
						{" • "}
						<VSCodeLink href="https://www.reddit.com/r/vbuild/"> r/vbuild</VSCodeLink>
					</p>

					<h3 className="text-md font-semibold">Development</h3>
					<p>
						<VSCodeLink href="https://github.com/SGranquist13/cline">GitHub</VSCodeLink>
						{" • "}
						<VSCodeLink href="https://github.com/SGranquist13/cline/issues"> Issues</VSCodeLink>
						{" • "}
						<VSCodeLink href="https://github.com/SGranquist13/cline/discussions/categories/feature-requests?discussions_q=is%3Aopen+category%3A%22Feature+Requests%22+sort%3Atop">
							{" "}
							Feature Requests
						</VSCodeLink>
					</p>

					<h3 className="text-md font-semibold">Resources</h3>
					<p>
						<VSCodeLink href="https://docs.vbuild.dev/getting-started">Documentation</VSCodeLink>
						{" • "}
						<VSCodeLink href="https://vbuild.dev/">https://vbuild.dev</VSCodeLink>
					</p>
				</div>
			</Section>
		</div>
	)
}

export default AboutSection
