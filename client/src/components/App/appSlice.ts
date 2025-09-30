import { User } from '@components/UserProfile/UserProfile';
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AppDispatch } from "@redux/store";
import { getAppConfig, updateSomething, updateUser } from './appApi';
import type { AppConfiguration, AppState } from "./AppModel";

export const initialStateApp: AppState = {
	hasAccess: false,
	configuration: undefined,
	isTestSending: false
}

const appSlice = createSlice({
	name: "app",
	initialState: initialStateApp,
	reducers: {
		setAppConfig(state, action: PayloadAction<AppConfiguration>) {
			state.configuration = action.payload;
			state.hasAccess = true;
		},
		setIsTestSending(state, action: PayloadAction<boolean>) {
			state.isTestSending = action.payload;
		}
	}
});

export const { setAppConfig, setIsTestSending } = appSlice.actions;

export default appSlice.reducer;

export function loadConfiguration() {
	return async (dispatch: AppDispatch) => {
		const config = await getAppConfig();
		dispatch(setAppConfig(config));
	}
}

export function sendTestRequest(data: unknown) {
	return async (dispatch: AppDispatch) => {
		dispatch(setIsTestSending(true));
		await updateSomething(data);
		dispatch(setIsTestSending(false));
	}
}

export function sendUpdateUserRequest(data: User) {
	return async (dispatch: AppDispatch) => {
		dispatch(setIsTestSending(true));
		await updateUser(data);
		dispatch(setIsTestSending(false));
	}
}