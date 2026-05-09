import styled, { css } from "styled-components";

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
	background-color: ${({$backgroundColor = '#00f4aa'}) => $backgroundColor};
	border: 1px solid #00f4aa;
	border-radius: 5px;
  color: ${({$color = '#2D2950'}) => $color};
	${({ $size = "m" }) => size[$size]?.css || size.m.css}
	cursor: pointer;
`;

export default StyledButton;
