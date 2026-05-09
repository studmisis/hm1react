import styled from "styled-components";
import Button from "./Button";
import SecondaryButton from "./SecondaryButton";
import { common } from "../locale";
import { useState } from "react";

const StyledForm = styled.form`
	display: flex;
	flex-direction: column;
	gap: 5px;
`;

const StyledInput = styled.input`
	background-color: #2d2950;
	border: 1px solid #00f4aa;
	border-radius: 5px;
	color: #fff;

	&::placeholder {
		color: #fff;
	}

	&::-webkit-calendar-picker-indicator {
		display: none;
	}
`;

const emptyValues = {
	lastName: "",
	firstName: "",
	phone: "",
	birthDate: "",
	address: "",
};

function valuesFromContact(contact) {
	return contact
		? {
				lastName: contact.lastName ?? "",
				firstName: contact.firstName ?? "",
				phone: contact.phone ?? "",
				birthDate: contact.birthDate ?? "",
				address: contact.address ?? "",
			}
		: emptyValues;
}

export default function Form({ onClose, onSubmit, initialContact }) {
	const [values, setValues] = useState(() =>
		valuesFromContact(initialContact),
	);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setValues({ ...values, [name]: value });
	};

	const handleSubmit = (e) => {
		e.preventDefault();

		onSubmit({
			lastName: values.lastName.trim(),
			firstName: values.firstName.trim(),
			phone: values.phone.trim(),
			birthDate: values.birthDate,
			address: values.address.trim(),
		});
		setValues(emptyValues);
	};

	return (
		<StyledForm onSubmit={handleSubmit}>
			<StyledInput
				type="text"
				placeholder="Введите фамилию"
				onChange={handleChange}
				name="lastName"
				value={values.lastName}
				required
			/>
			<StyledInput
				type="text"
				placeholder="Введите имя"
				onChange={handleChange}
				name="firstName"
				value={values.firstName}
				required
			/>
			<StyledInput
				type="tel"
				placeholder="Введите нормер телефона"
				onChange={handleChange}
				name="phone"
				value={values.phone}
				required
			/>
			<StyledInput
				type="date"
				placeholder="Введите дату рождения"
				onChange={handleChange}
				name="birthDate"
				value={values.birthDate}
				required
			/>
			<StyledInput
				type="text"
				placeholder="Введите адрес"
				onChange={handleChange}
				name="address"
				value={values.address}
				required
			/>
			<Button style={{ margin: "20px 0 10px" }}>{common.button.ok}</Button>
			<SecondaryButton onClick={onClose} type="button">
				{common.button.cancel}
			</SecondaryButton>
		</StyledForm>
	);
}
