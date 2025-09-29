import "./HomePage.scss";
import { useAppDispatch, useAppSelector } from "@redux/reduxHooks";
import { sendTestRequest } from "@components/App/appSlice";
import { useState, ChangeEvent, useEffect } from "react";
import { Button, Checkbox, InputGroup, MenuItem } from "@blueprintjs/core";
import { Select } from "@blueprintjs/select";
import { ItemRendererProps } from "@blueprintjs/select/src/common/itemRenderer";

export default function HomePage() {
	return (
		<div className="home-page">
			<h1 className="header">Welcome to MedeInterview</h1>
			<Body />
		</div>
	);
}

function Body() {
	const dispatch = useAppDispatch();
	const userName = useAppSelector(s => s.app.configuration?.userName);
	const isTestSending = useAppSelector(s => s.app.isTestSending);
	const [isTestSent, setIsTestSent] = useState(false);
	const [formState, setFormState] = useState<FormState>({
		textValue: "",
		checkValue: false,
		selectValue: options[0]
	});

	useEffect(() => {
		if (isTestSent && !isTestSending) {
			const timer = setTimeout(() => setIsTestSent(false), 3000);
			return () => clearTimeout(timer);
		}
	}, [isTestSent, isTestSending]);

	function onClick() {
		setIsTestSent(true);
		dispatch(sendTestRequest(formState));
	}

	function onTextChange(e: ChangeEvent<HTMLInputElement>) {
		setFormState(s => ({ ...s, textValue: e.target.value }));
	}

	function onCheckChange() {
		setFormState(s => ({ ...s, checkValue: !s.checkValue }));
	}

	function onItemSelect(item: SelectItem) {
		setFormState(s => ({ ...s, selectValue: item }));
	}

	function itemRenderer(item: SelectItem, { handleClick, modifiers }: ItemRendererProps) {
		return (
			<MenuItem
				key={item.value}
				text={item.label}
				onClick={handleClick}
				active={modifiers.active}
			/>
		)
	}

	return (
		<div className="body">
			<div className="instructions">
				<p>Hello {userName}</p>
				<p>Please fill fields and send request</p>
			</div>
			<div className="form">
				<label>
					<span>Text Value:</span>
					<InputGroup round placeholder="value" value={formState.textValue} onChange={onTextChange} />
				</label>
				<label>
					<span>Check Value:</span>
					<Checkbox checked={formState.checkValue} onChange={onCheckChange} />
				</label>
				<label>
					<span>Select Value:</span>
					<Select items={options} onItemSelect={onItemSelect} itemRenderer={itemRenderer} filterable={false}>
						<Button text={formState.selectValue.label} endIcon="double-caret-vertical" />
					</Select>
				</label>
				<Button onClick={onClick}>Send Request</Button>
			</div>
			{isTestSent && (
				isTestSending ? <p>Sending...</p> : <p>Test request sent!</p>
			)}
		</div>
	)
}

declare type FormState = {
	textValue: string;
	checkValue: boolean;
	selectValue: SelectItem;
}

declare type SelectItem = { label: string; value: string; }

const options: SelectItem[] = [
	{ label: 'Option 1', value: 'option1' },
	{ label: 'Option 2', value: 'option2' },
	{ label: 'Option 3', value: 'option3' },
];
