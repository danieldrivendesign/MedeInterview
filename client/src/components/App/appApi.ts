import { AppConfiguration } from "@components/App/AppModel";
import { DepartmentSelectItem, User, UserFormState } from '@components/UserProfile/UserProfile';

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
export async function updateSomething(data: unknown) {
	const response = await fetch('/api/config/something', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(data)
	});

	return response.json();
}

export declare type Department = {
	id: number;
	name: string;
};
export async function getUserDepartments() {
	const response = await fetch('/api/user/departments', {
		method: 'GET',
		headers: {
			'Content-Type': 'application/json'
		}
	});

	return await response.json() as Department[];
}

export async function getUser(id: number) {
	const response = await fetch(`/api/user/${id}`, {
		method: 'GET',
		headers: {
			'Content-Type': 'application/json'
		}
	});

	return await response.json() as User;
}

export async function updateUser(data: User) {
	const response = await fetch(`/api/user/`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(data)
	});

	return response.json();
}