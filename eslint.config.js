import js from "@eslint/js";
import tseslint from "@typescript-eslint/eslint-plugin";
import tsparser from "@typescript-eslint/parser";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";
import importPlugin from "eslint-plugin-import";
import prettier from "eslint-plugin-prettier";

export default [
	js.configs.recommended,
	{
		files: ["src/**/*.{ts,tsx,js,jsx}"],
		languageOptions: {
			parser: tsparser,
			parserOptions: {
				ecmaVersion: "latest",
				sourceType: "module",
				ecmaFeatures: {
					jsx: true,
				},
			},
			globals: {
				window: "readonly",
				document: "readonly",
				console: "readonly",
				localStorage: "readonly",
				HTMLFormElement: "readonly",
				HTMLInputElement: "readonly",
				HTMLTextAreaElement: "readonly",
				HTMLElement: "readonly",
			},
		},
		plugins: {
			"@typescript-eslint": tseslint,
			react,
			"react-hooks": reactHooks,
			"jsx-a11y": jsxA11y,
			import: importPlugin,
			prettier,
		},
		rules: {
			...react.configs.recommended.rules,
			...tseslint.configs.recommended.rules,
			"react/jsx-filename-extension": [
				"warn",
				{ extensions: [".tsx", ".jsx"] },
			],
			"react/jsx-props-no-spreading": "off",
			"react/function-component-definition": "off",
			"arrow-body-style": "off",
			"react/prop-types": "off",
			"react/self-closing-comp": "off",
			"no-console": "off",
			"no-nested-ternary": "off",
			"import/no-extraneous-dependencies": "off",
			"react/no-array-index-key": "off",
			"import/no-dynamic-require": "off",
			"global-require": "off",
			"no-useless-return": "off",
			"import/extensions": [
				"error",
				"ignorePackages",
				{
					ts: "never",
					tsx: "never",
					js: "never",
					jsx: "never",
				},
			],
		},
		settings: {
			react: {
				version: "detect",
			},
			"import/resolver": {
				node: {
					extensions: [".ts", ".tsx", ".js", ".jsx"],
				},
			},
		},
	},
];
