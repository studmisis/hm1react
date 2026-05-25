import styled from "styled-components";
import { colors, radius } from "./theme";

const StyledListItem = styled.li`
	background-color: ${colors.accent};
	padding: 10px;
	margin-bottom: 10px;
	border-radius: ${radius.sm};
	color: ${colors.textOnAccent};
	display: flex;
	justify-content: space-between;
`;

export default StyledListItem;
