import styled from "styled-components";
import { colors } from "./theme";

export const Box = styled.div`
	display: flex;
	flex-direction: column;
	gap: 12px;
	max-width: 700px;
	font-size: 18px;
	line-height: 1.4;
`;

export const Title = styled.h1`
	font-size: 28px;
	color: ${colors.accent};
`;

export const ExternalLink = styled.a`
	color: ${colors.accent};
	border-bottom: 1px solid ${colors.accent};

	&:hover {
		opacity: 0.85;
	}
`;
