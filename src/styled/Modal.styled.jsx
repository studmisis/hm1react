import styled from "styled-components";
import { border, colors, radius } from "./theme";

export const Overlay = styled.div`
	position: fixed;
	background-color: rgba(0, 0, 0, 0.3);
	inset: 0;
	z-index: 1;
	display: flex;
	justify-content: center;
	align-items: center;
`;

export const StyledModal = styled.div`
	min-width: 250px;
	min-height: 100px;
	background-color: ${colors.bg};
	z-index: 2;
	position: relative;
	border: ${border.accent};
	border-radius: ${radius.md};
	padding: 15px;
	display: flex;
	flex-direction: column;
`;
