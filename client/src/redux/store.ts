import { combineSlices, configureStore } from "@reduxjs/toolkit";
import appReducer from "@components/App/appSlice";

export const rootReducer = combineSlices({
	app: appReducer,
});

export default function setupStore(preloadedState?: Partial<RootState>) {
	return configureStore({
		reducer: rootReducer,
		preloadedState,
	});
}

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore["dispatch"];
