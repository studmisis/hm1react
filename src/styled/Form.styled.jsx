import styled from "styled-components";

export const StyledForm = styled.form`
	display: flex;
	flex-direction: column;
	gap: 5px;
`;

export const StyledInput = styled.input`
	&::-webkit-calendar-picker-indicator {
		display: none;
	}
`;
