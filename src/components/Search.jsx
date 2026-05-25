import { common } from "../locale";
import { StyledSearch } from "../styled/Search.styled";


export default function Search({ value, onChange }) {
	return (
		<StyledSearch
			type="search"
			placeholder={common.search.placeholder}
			value={value}
			onChange={(e) => onChange(e.target.value)}
		/>
	);
}
