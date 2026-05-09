import styled from "styled-components";
import { StyledModal } from "../styled/Modal.styled";
import Form from "./Form";

const Overlay = styled.div`
	position: fixed;
	background-color: rgba(0, 0, 0, 0.3);
	inset: 0;
	z-index: 1;
	display: flex;
	justify-content: center;
	align-items: center;
`;

export default function Modal({
	isOpen,
	onClose,
	onKeyDown,
	onSubmitContact,
	initialContact,
}) {
	if (!isOpen) {
		return null;
	}

	return (
		<>
			<Overlay onClick={onClose}>
				<StyledModal
					onClick={(e) => e.stopPropagation()}
					onKeyDown={(e) => onKeyDown(e)}
				>
					<Form
						key={initialContact?.id ?? "new"}
						onSubmit={onSubmitContact}
						onClose={onClose}
						initialContact={initialContact}
					/>
				</StyledModal>
			</Overlay>
		</>
	);
}
