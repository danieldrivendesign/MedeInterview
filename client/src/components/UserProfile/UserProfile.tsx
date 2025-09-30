import { Button, Checkbox, InputGroup, MenuItem } from '@blueprintjs/core';
import { Select } from '@blueprintjs/select';
import { ItemRendererProps } from '@blueprintjs/select/src/common/itemRenderer';
import { getUser, getUserDepartments } from '@components/App/appApi';
import { sendTestRequest, sendUpdateUserRequest } from '@components/App/appSlice';
import { useAppDispatch, useAppSelector } from '@redux/reduxHooks';
import React, { useEffect, useState } from 'react';
import './UserProfile.scss';

export declare type DepartmentSelectItem = { label: string; value: number; }

export declare type UserFormState = {
	firstName: string;
	lastName: string;
	email: string;
	isTestUser: boolean;
	role?: DepartmentSelectItem;
}

export declare type User = {
	userId: number;
	firstName: string;
	lastName: string;
	email: string;
	departmentId: number;
	isTestUser: boolean;
}

const getOptions = async () => {
	return await getUserDepartments();
};

export default function UserProfile() {
	return (
		<div className="user-profile">
			<UserProfileBody/>
		</div>
	);
}

function UserProfileBody() {
	const dispatch = useAppDispatch();
	const userId = useAppSelector(s => s.app.configuration?.userId);
	const [options, setOptions] = useState<DepartmentSelectItem[]>([]);
	const [currentUser, setCurrentUser] = useState<User>();
	const [formState, setFormState] = useState<UserFormState>({
		firstName: '',
		lastName: '',
		email: '',
		isTestUser: false,
		role: { label: '', value: -1 }
	});
	const isTestSending = useAppSelector(s => s.app.isTestSending);
	const [isTestSent, setIsTestSent] = useState(false);

	useEffect(() => {
		if (userId === undefined)
			return;

		getUser(userId).then(u => {
			setCurrentUser(u);
			setFormState(s => ({
				...s,
				firstName: u.firstName ?? '',
				lastName: u.lastName ?? '',
				email: u.email ?? '',
				isTestUser: u.isTestUser ?? false
			}));
		});
	}, [userId]);

	useEffect(() =>{
		getUserDepartments().then(ds => {
			const deps = ds.map(d => ({ label: d.name, value: d.id }));
			setOptions(deps);
			setFormState(s => ({
				...s,
				role: deps.find(d => d.value === s.role?.value)
					|| deps.find(d => currentUser && d.value === currentUser.departmentId)
					|| deps[0]
			}));
		});
	}, [])

	useEffect(() => {
		if (isTestSent && !isTestSending) {
			const timer = setTimeout(() => setIsTestSent(false), 3000);
			return () => clearTimeout(timer);
		}
	}, [isTestSent, isTestSending]);

	const onFirstNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setFormState(s => ({ ...s, firstName: e.target.value }));
	};
	const onLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setFormState(s => ({ ...s, lastName: e.target.value }));
	};

	function onItemSelect(item: DepartmentSelectItem) {
		setFormState(s => ({ ...s, role: item }));
	}

	function onCheckChange() {
		setFormState(s => ({ ...s, isTestUser: !s.isTestUser }));
	}

	function itemRenderer(item: DepartmentSelectItem, { handleClick, modifiers }: ItemRendererProps) {
		return (
			<MenuItem
				key={item.value}
				text={item.label}
				onClick={handleClick}
				active={modifiers?.active}
			/>
		);

	}

	function onClick() {
		const user: User = {
			userId: userId ?? -1,
			firstName: formState.firstName,
			lastName: formState.lastName,
			email: currentUser?.email ?? '',
			departmentId: formState.role?.value ?? -1,
			isTestUser: currentUser?.isTestUser ?? false
		};
		setIsTestSent(true);
		dispatch(sendUpdateUserRequest(user));
	}

	return (
		<div className="body">
			<div className="profile-header">
				<h1> User Profile </h1>
			</div>
			<div className="form bordered">
				<h3 className={'underlined'}> Contact </h3>
				<label className="input-label">
					<span>First Name:</span>
					<InputGroup round placeholder="value" value={formState.firstName} onChange={onFirstNameChange}
								className="input-field"/>
				</label>
				<label className="input-label">
					<span>Last Name:</span>
					<InputGroup round placeholder="value" value={formState.lastName} onChange={onLastNameChange}
								className="input-field"/>
				</label>
				<label className="input-label">
					<span>Email:</span>
					<InputGroup readOnly={true} disabled={true} round value={formState.email} className="input-field"/>
				</label>
				<p className="email-warning"> Email cannot be edited. Contact support if it has changed. </p>
				<h3 className={'underlined'}> Role </h3>
				<label className="input-label">
					<span>Role:</span>
					<Select items={options} onItemSelect={onItemSelect} itemRenderer={itemRenderer}
							className="input-field"
							filterable={false}>
						<Button text={formState.role?.label ?? ''} endIcon="double-caret-vertical"/>
					</Select>
				</label>
				<label className="input-label">
					<span className={'input-test'}>Test User:</span>
					<Checkbox checked={formState.isTestUser} onChange={onCheckChange}
							  className="input-field"/>
				</label>
				<div className="save-button-parent bordered">
					<Button onClick={onClick} className={'save-button'}>Save Changes</Button>
				</div>
			</div>
			{isTestSent && (
				isTestSending ? <p>Sending...</p> : <p>Update request sent!</p>
			)}
		</div>
	);
}
