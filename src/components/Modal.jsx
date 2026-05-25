import { Overlay, StyledModal } from "../styled/Modal.styled";
import Form from "./Form";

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
	);
}
