import { useEffect, useState } from "react";

export default function useFetch(url) {
	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		let cancelled = false;

		fetch(url)
			.then((res) => {
				if (!res.ok) {
					throw new Error(`HTTP ${res.status}`);
				}
				return res.json();
			})
			.then((json) => {
				if (!cancelled) {
					setData(json);
					setError(null);
				}
			})
			.catch((err) => {
				if (!cancelled) {
					setError(err);
					setData([]);
				}
			})
			.finally(() => {
				if (!cancelled) {
					setLoading(false);
				}
			});

		return () => {
			cancelled = true;
		};
	}, [url]);

	return { data, loading, error };
}
