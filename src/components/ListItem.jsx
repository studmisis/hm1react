import styled from "styled-components";
import { common } from "../locale";
import StyledListItem from "../styled/ListItem.styled";
import SecondaryButton from "./SecondaryButton";

const Info = styled.div`
	display: flex;
	flex-direction: column;
	gap: 4px;
	flex: 1;
	min-width: 0;
	font-size: 16px;
	line-height: 1.25;
`;

const Line = styled.span`
	word-break: break-word;
`;

const Actions = styled.div`
	display: flex;
	gap: 5px;
	flex-shrink: 0;
	align-self: flex-start;
`;

export default function ListItem({ el, i, onDelete, onEdit }) {
	return (
		<StyledListItem>
			<Info>
				<Line>
					<strong>
						{i + 1}. {el.name}
					</strong>
				</Line>
				<Line>Тел.: {el.phone}</Line>
				<Line>Почта: {el.email}</Line>
				<Line>Компания: {el.company?.name ?? "-"}</Line>
			</Info>
			<Actions>
				<SecondaryButton size={"s"} onClick={() => onEdit(el)}>
					{common.button.edit}
				</SecondaryButton>
				<SecondaryButton size={"s"} onClick={() => onDelete(el.id)}>
					{common.button.delete}
				</SecondaryButton>
			</Actions>
		</StyledListItem>
	);
}
