import "./App.scss";
import { useEffect } from "react";
import { loadConfiguration } from "./appSlice";
import { useAppDispatch } from "@redux/reduxHooks";
import PageContent from "../PageContent/PageContent";
import AppFooter from "./AppFooter";
import LeftMenu from "@components/Menu/Menu";

export default function App() {
	const dispatch = useAppDispatch();

	useEffect(() => {
		dispatch(loadConfiguration());
	}, []);

	return (
		<div id="App">
			<LeftMenu />
			<PageContent />
			<AppFooter />
		</div>
	);
}
