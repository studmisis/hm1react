import { Outlet } from "react-router-dom";
import { common } from "../locale";
import { Nav, StyledNavLink, Wrapper } from "../styled/Layout.styled";

export default function Layout() {
	return (
		<Wrapper>
			<Nav>
				<StyledNavLink to="/" end>
					{common.nav.contacts}
				</StyledNavLink>
				<StyledNavLink to="/about">{common.nav.about}</StyledNavLink>
			</Nav>
			<Outlet />
		</Wrapper>
	);
}
