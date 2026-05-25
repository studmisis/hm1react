import { common } from "../locale";
import { StyledErrorMessage } from "../styled/ErrorMessage.styled";

export default function ErrorMessage({ error }) {
	if (!error) {
		return null;
	}

	return (
		<StyledErrorMessage>
			{common.error.prefix} {error.message ?? String(error)}
		</StyledErrorMessage>
	);
}
