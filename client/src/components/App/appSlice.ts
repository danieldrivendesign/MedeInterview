import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AppDispatch } from "@redux/store";
import { getAppConfig } from "./appApi";
import type { AppConfiguration, AppState } from "./AppModel";

export const initialStateApp: AppState = {
	hasAccess: false,
	configuration: undefined
}

const appSlice = createSlice({
	name: "app",
	initialState: initialStateApp,
	reducers: {
		setAppConfig(state, action: PayloadAction<AppConfiguration>) {
			state.configuration = action.payload;
			state.hasAccess = true;
		}
	}
});

export const { setAppConfig } = appSlice.actions;

export default appSlice.reducer;

export function loadConfiguration() {
	return async (dispatch: AppDispatch) => {
		const config = await getAppConfig();
		dispatch(setAppConfig(config));
	}
}
