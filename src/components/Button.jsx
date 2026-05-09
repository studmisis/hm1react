import StyledButton from "../styled/Button.styled";

export default function Button({ children, size = "m", ...props }) {

	return (
		<StyledButton $size={size} {...props}>
			{children}
		</StyledButton>
	);
}
