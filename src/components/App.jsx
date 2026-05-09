import { useState } from "react";
import { common } from "../locale";
import Button from "./Button";
import List from "./List";
import Modal from "./Modal";
import SecondaryButton from "./SecondaryButton";
import styled from "styled-components";
import { v4 as uuidv4 } from "uuid";

const initialData = [
	{
		id: uuidv4(),
		lastName: "Иванов",
		firstName: "Иван",
		phone: "+7 (900) 111-22-33",
		birthDate: "1998-03-14",
		address: "Москва, ул. Тверская, д. 10",
	},
	{
		id: uuidv4(),
		lastName: "Петрова",
		firstName: "Анна",
		phone: "+7 (901) 222-33-44",
		birthDate: "2000-07-01",
		address: "Санкт-Петербург, Невский пр., д. 25",
	},
	{
		id: uuidv4(),
		lastName: "Смирнов",
		firstName: "Максим",
		phone: "+7 (902) 333-44-55",
		birthDate: "1995-11-23",
		address: "Казань, ул. Баумана, д. 5",
	},
];

const Box = styled.div`
	width: 100%;
	height: 100%;
	padding: 50px;
`;

const BoxButton = styled.div`
	display: flex;
	gap: 5px;
`;
export default function App() {
	const [data, setData] = useState(initialData);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingContact, setEditingContact] = useState(null);

	const handleOpenModalAdd = () => {
		setEditingContact(null);
		setIsModalOpen(true);
	};
	const handleOpenModalEdit = (contact) => {
		setEditingContact(contact);
		setIsModalOpen(true);
	};

	const handleCloseModal = () => {
		setIsModalOpen(false);
		setEditingContact(null);
	};

	const handleKeyDown = (e) => {
		if (e.key === "Escape") {
			handleCloseModal();
		}
	};

	const handleDelete = (id) => {
		setData(data.filter((el) => el.id !== id));
	};

	const handleDeleteAll = () => {
		setData([]);
	};

	const handleAdd = (contact) => {
		if (editingContact) {
			setData(
				data.map((el) =>
					el.id === editingContact.id ? { ...el, ...contact } : el
				)
			);
		} else {
			setData([...data, { ...contact, id: uuidv4() }]);
		}
		handleCloseModal();
	};

	return (
		<Box>
			<BoxButton>
				<Button onClick={handleOpenModalAdd}>{common.button.add}</Button>
				<SecondaryButton onClick={handleDeleteAll}>
					{common.button.deleteAll}
				</SecondaryButton>
			</BoxButton>
			{data.length > 0 ? (
				<List data={data} onDelete={handleDelete} onEdit={handleOpenModalEdit}/>
			) : (
				<h2 style={{ marginTop: "10px" }}>Список пуст</h2>
			)}
			<Modal
				isOpen={isModalOpen}
				onClose={handleCloseModal}
				onKeyDown={handleKeyDown}
				onSubmitContact={handleAdd}
				initialContact={editingContact}
			/>
		</Box>
	);
}
