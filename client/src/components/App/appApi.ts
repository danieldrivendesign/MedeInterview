import { AppConfiguration } from "@components/App/AppModel";

// Example of Get request
export async function getAppConfig() {
	const response = await fetch('/api/config', {
		method: 'GET',
		headers: {
			'Content-Type': 'application/json'
		}
	});

	return await response.json() as AppConfiguration;
}

// Example of Post request
export async function updateSomething() {
	let data = { key: 'value' };
	const response = await fetch('/api/config/something', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(data)
	});

	return response.json();
}
