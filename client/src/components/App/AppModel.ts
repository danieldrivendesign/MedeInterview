export declare type AppState = {
	hasAccess: boolean;
	configuration?: AppConfiguration;
	isTestSending: boolean;
}

export declare type AppConfiguration = {
	userId: number;
	userName: string;
	lastLoginDate: string;
}
