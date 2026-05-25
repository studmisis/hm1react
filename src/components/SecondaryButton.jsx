import { colors } from "../styled/theme";
import Button from "./Button";

export default function SecondaryButton({
	children,
	color = colors.text,
	backgroundColor = colors.bg,
	...props
}) {
	return (
		<Button $color={color} $backgroundColor={backgroundColor} {...props}>
			{children}
		</Button>
	);
}
