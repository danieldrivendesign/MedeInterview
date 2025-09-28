import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import pluginPrettier from "eslint-plugin-prettier";

export default [
	{
		settings: {
			react: {
				version: "detect"
			}
		}
	},
	{
		ignores: ["node_modules/*", "build/*", "public/*", "coverage/*"]
	},
	{
		files: ["**/*.ts", "**/*.tsx"]
	},
	{
		languageOptions: {
			globals: globals.browser
		}
	},
	pluginJs.configs.recommended,
	...tseslint.configs.recommended,
	pluginReact.configs.flat.recommended,
	{
		plugins: {
			prettier: pluginPrettier
		},
		rules: {
			"prettier/prettier": [
				"error",
				{
					endOfLine: "auto"
				}
			]
		}
	},
	{
		rules: {
			"linebreak-style": "off",
			"react/jsx-uses-react": "off",
			"react/react-in-jsx-scope": "off",
			"react-hooks/exhaustive-deps": "off",
			"testing-library/no-node-access": "off",
			"@typescript-eslint/no-namespace": "off",
			"@typescript-eslint/no-non-null-asserted-optional-chain": "off",
			"@typescript-eslint/no-unused-vars": [
				"error",
				{
					args: "all",
					argsIgnorePattern: "^_",
					caughtErrors: "all",
					caughtErrorsIgnorePattern: "^_",
					destructuredArrayIgnorePattern: "^_",
					varsIgnorePattern: "^_",
					ignoreRestSiblings: true
				}
			],
			"@typescript-eslint/no-restricted-imports": [
				"warn",
				{
					name: "react-redux",
					importNames: ["useSelector", "useDispatch"],
					message: "Use typed hooks `useAppDispatch` and `useAppSelector` instead."
				}
			]
		}
	}
];
