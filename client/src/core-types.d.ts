declare let reactPublicUrl: string;
declare type Dictionary<T = any> = { [key: string]: T };

interface Window {
	reactPublicUrl: string;
}
