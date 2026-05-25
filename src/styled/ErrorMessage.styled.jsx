import styled from "styled-components";
import { border, colors, radius } from "./theme";

export const StyledErrorMessage = styled.p`
	margin-top: 15px;
	padding: 10px 12px;
	border: ${border.accent};
	border-radius: ${radius.sm};
	color: ${colors.accent};
`;
