import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import GlobalStyle from "./Main.styled";
import AboutPage from "./pages/AboutPage";
import ContactsPage from "./pages/ContactsPage";

const rootElement = document.getElementById("root");

ReactDOM.createRoot(rootElement).render(
	<React.StrictMode>
		<GlobalStyle />
		<BrowserRouter>
			<Routes>
				<Route element={<Layout />}>
					<Route index element={<ContactsPage />} />
					<Route path="about" element={<AboutPage />} />
				</Route>
			</Routes>
		</BrowserRouter>
	</React.StrictMode>,
);
