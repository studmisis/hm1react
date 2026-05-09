import StyledList from "../styled/List.styled";
import ListItem from "./ListItem";

export default function List({ data, onDelete, onEdit, ...props }) {
	return (
		<StyledList {...props}>
			{data.map((el, i) => (
				<ListItem
					el={el}
					i={i}
					key={el.id}
					onDelete={onDelete}
					onEdit={onEdit}
				/>
			))}
		</StyledList>
	);
}
