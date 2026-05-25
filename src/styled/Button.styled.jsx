import styled, { css } from "styled-components";
import { border, colors, radius } from "./theme";

const size = {
	s: {
		css: css`
			font-size: 16px;
			height: 22px;
			padding: 0 16px;
		`,
	},

	m: {
		css: css`
			font-size: 20px;
			height: 28px;
			padding: 0 20px;
		`,
	},

	l: {
		css: css`
			font-size: 24px;
			height: 32px;
			padding: 0 24px;
		`,
	},
};

const StyledButton = styled.button`
	background-color: ${({ $backgroundColor = colors.accent }) => $backgroundColor};
	border: ${border.accent};
	border-radius: ${radius.sm};
	color: ${({ $color = colors.textOnAccent }) => $color};
	${({ $size = "m" }) => size[$size]?.css || size.m.css}
	cursor: pointer;
`;

export default StyledButton;
