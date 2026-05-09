import Button from "./Button";

export default function SecondaryButton({
	children,
	color = "#fff",
	backgroundColor = "#2D2950",
	...props
}) {
	return (
		<Button $color={color} $backgroundColor={backgroundColor} {...props}>
			{children}
		</Button>
	);
}
