import { NavLink } from "react-router-dom";
import styled from "styled-components";
import { colors } from "./theme";

export const Wrapper = styled.div`
	width: 100%;
	min-height: 100%;
	padding: 50px;
`;

export const Nav = styled.nav`
	display: flex;
	gap: 20px;
	margin-bottom: 30px;
`;

export const StyledNavLink = styled(NavLink)`
	font-size: 20px;
	border-bottom: 2px solid transparent;

	&.active {
		color: ${colors.accent};
		border-bottom-color: ${colors.accent};
	}

	&:hover {
		color: ${colors.accent};
	}
`;
