import { useEffect, useMemo, useState } from "react";
import { common } from "../locale";
import Button from "../components/Button";
import ErrorMessage from "../components/ErrorMessage";
import List from "../components/List";
import Loader from "../components/Loader";
import Modal from "../components/Modal";
import Search from "../components/Search";
import SecondaryButton from "../components/SecondaryButton";
import useDebounce from "../hooks/useDebounce";
import useFetch from "../hooks/useFetch";
import { BoxButton, EmptyMessage } from "../styled/ContactsPage.styled";
import { filterContacts } from "../utils/filterContacts";
import { v4 as uuidv4 } from "uuid";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export default function ContactsPage() {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [editingContact, setEditingContact] = useState(null);
	const [searchQuery, setSearchQuery] = useState("");
	const { data: usersFromApi, loading, error } = useFetch(API_URL);
	const [data, setData] = useState([]);

	const debouncedSearch = useDebounce(searchQuery, 500);

	const filteredData = useMemo(
		() => filterContacts(data, debouncedSearch),
		[data, debouncedSearch],
	);

	useEffect(() => {
		if (!loading && !error && usersFromApi?.length) {
			// eslint-disable-next-line react-hooks/set-state-in-effect
			setData(usersFromApi);
		}
	}, [loading, error, usersFromApi]);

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
		setSearchQuery("");
	};

	const handleAdd = (contact) => {
		if (editingContact) {
			setData(
				data.map((el) =>
					el.id === editingContact.id ? { ...el, ...contact } : el,
				),
			);
		} else {
			setData([...data, { ...contact, id: uuidv4() }]);
		}
		handleCloseModal();
	};

	const showList = !loading && !error && data.length > 0;

	return (
		<>
			<BoxButton>
				<Button onClick={handleOpenModalAdd}>{common.button.add}</Button>
				<SecondaryButton onClick={handleDeleteAll}>
					{common.button.deleteAll}
				</SecondaryButton>
			</BoxButton>
			{loading && <Loader />}
			<ErrorMessage error={error} />
			{showList && (
				<>
					<Search value={searchQuery} onChange={setSearchQuery} />
					{filteredData.length > 0 ? (
						<List
							data={filteredData}
							onDelete={handleDelete}
							onEdit={handleOpenModalEdit}
						/>
					) : (
						<EmptyMessage>{common.search.empty}</EmptyMessage>
					)}
				</>
			)}
			{!loading && !error && data.length === 0 && (
				<EmptyMessage>Список пуст</EmptyMessage>
			)}
			<Modal
				isOpen={isModalOpen}
				onClose={handleCloseModal}
				onKeyDown={handleKeyDown}
				onSubmitContact={handleAdd}
				initialContact={editingContact}
			/>
		</>
	);
}
