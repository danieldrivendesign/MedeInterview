import "./common/inter-all.scss";
import "normalize.css";
import "@blueprintjs/core/lib/css/blueprint.css";
import { StrictMode } from "react";
import { BrowserRouter } from "react-router-dom";
import { Provider as ReduxProvider } from "react-redux";
import { BlueprintProvider, FocusStyleManager } from "@blueprintjs/core";
import setupStore from "@redux/store";
import App from "@components/App/App";
import { createRoot } from "react-dom/client";

FocusStyleManager.onlyShowFocusOnTabs();

window.reactPublicUrl = import.meta.env.VITE_PUBLIC_URL;

const domRoot = createRoot(document.getElementById("root") as HTMLElement);
const store = setupStore();

domRoot.render(
	<StrictMode>
		<ReduxProvider store={store}>
			<BrowserRouter basename={reactPublicUrl ?? "/"}>
				<BlueprintProvider>
					<App />
				</BlueprintProvider>
			</BrowserRouter>
		</ReduxProvider>
	</StrictMode>
);
