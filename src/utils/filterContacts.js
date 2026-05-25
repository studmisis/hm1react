export function filterContacts(list, query) {
	const q = query.trim().toLowerCase();
	if (!q) {
		return list;
	}

	return list.filter((el) => {
		const companyName = el.company?.name ?? "";
		const haystack = [el.name, el.email, el.phone, companyName]
			.filter(Boolean)
			.join(" ")
			.toLowerCase();

		return haystack.includes(q);
	});
}
