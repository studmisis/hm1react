import { Dot, Spinner } from "../styled/Loader.styled";

export default function Loader() {
	return (
		<Spinner>
			<Dot />
			<Dot />
		</Spinner>
	);
}
