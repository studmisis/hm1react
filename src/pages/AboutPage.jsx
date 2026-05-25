import { common } from "../locale";
import { Box, ExternalLink, Title } from "../styled/About.styled";

export default function AboutPage() {
	return (
		<Box>
			<Title>{common.about.title}</Title>
			<p>{common.about.description}</p>
			<p>{common.about.api}</p>
			<p>
				{common.about.sourceLabel}{" "}
				<ExternalLink
					href="https://jsonplaceholder.typicode.com/users"
					target="_blank"
					rel="noreferrer"
				>
					jsonplaceholder.typicode.com/users
				</ExternalLink>
			</p>
			<p>{common.about.features}</p>
		</Box>
	);
}
