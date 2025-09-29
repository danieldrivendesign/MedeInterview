import "./Menu.scss";
import { Button, Tooltip } from "@blueprintjs/core";
import { Home } from "@blueprintjs/icons";
import { NavLink } from "react-router-dom";

export default function LeftMenu() {
	return (
		<div className="menu">
			<Tooltip content="Home" position="right">
				<NavLink to="/">
					<Button icon={<Home />}></Button>
				</NavLink>
			</Tooltip>
		</div>
	)
}
