import styled from "styled-components";
import { border, radius } from "./theme";

const StyledList = styled.ul`
	margin-top: 20px;
	padding: 15px;
	list-style-type: none;
	border: ${border.accent};
	border-radius: ${radius.sm};
`;

export default StyledList;
