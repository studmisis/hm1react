import Button from "./Button";
import SecondaryButton from "./SecondaryButton";
import { common } from "../locale";
import { StyledForm, StyledInput } from "../styled/Form.styled";
import { useState } from "react";

const PHONE_INVALID_CHARS = /[^\d\s+\-()xX]/g;

const emptyValues = {
	name: "",
	phone: "",
	email: "",
	companyName: "",
};

function valuesFromContact(contact) {
	return contact
		? {
				name: contact.name ?? "",
				phone: contact.phone ?? "",
				email: contact.email ?? "",
				companyName: contact.company?.name ?? "",
			}
		: emptyValues;
}

export default function Form({ onClose, onSubmit, initialContact }) {
	const [values, setValues] = useState(() =>
		valuesFromContact(initialContact),
	);

	const handleChange = (e) => {
		const { name, value } = e.target;
		const next =
			name === "phone" ? value.replace(PHONE_INVALID_CHARS, "") : value;
		setValues({ ...values, [name]: next });
	};

	const handleSubmit = (e) => {
		e.preventDefault();

		onSubmit({
			name: values.name.trim(),
			phone: values.phone.trim(),
			email: values.email.trim(),
			company: { name: values.companyName.trim() },
		});
		setValues(emptyValues);
	};

	return (
		<StyledForm onSubmit={handleSubmit}>
			<StyledInput
				type="text"
				placeholder="Введите имя"
				onChange={handleChange}
				name="name"
				value={values.name}
				required
			/>
			<StyledInput
				type="tel"
				inputMode="tel"
				placeholder="Введите номер телефона"
				onChange={handleChange}
				name="phone"
				value={values.phone}
				required
			/>
			<StyledInput
				type="email"
				placeholder="Введите email"
				onChange={handleChange}
				name="email"
				value={values.email}
				required
			/>
			<StyledInput
				type="text"
				placeholder="Введите компанию"
				onChange={handleChange}
				name="companyName"
				value={values.companyName}
				required
			/>
			<Button style={{ margin: "20px 0 10px" }}>{common.button.ok}</Button>
			<SecondaryButton onClick={onClose} type="button">
				{common.button.cancel}
			</SecondaryButton>
		</StyledForm>
	);
}
