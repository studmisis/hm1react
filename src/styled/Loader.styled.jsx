import styled, { keyframes } from "styled-components";
import { colors } from "./theme";

const rotate = keyframes`
	100% {
		transform: rotate(360deg);
	}
`;

const bounce = keyframes`
	0%,
	100% {
		transform: scale(0);
	}

	50% {
		transform: scale(1);
	}
`;

export const Spinner = styled.div`
	margin: 100px auto;
	width: 40px;
	height: 40px;
	position: relative;
	text-align: center;
	animation: ${rotate} 2s infinite linear;
`;

export const Dot = styled.span`
	width: 60%;
	height: 60%;
	display: inline-block;
	position: absolute;
	top: 0;
	background-color: ${colors.accent};
	border-radius: 100%;
	animation: ${bounce} 2s infinite ease-in-out;

	&:nth-of-type(2) {
		top: auto;
		bottom: 0;
		animation-delay: -1s;
	}
`;
