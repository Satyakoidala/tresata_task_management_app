/* eslint-disable */

export default {
	/*
		a preset is a set of plugins used to support particular language features.
		The presets Babel uses: es2015, react, typescript
	*/
	presets: [
		"@babel/preset-env", //compiling ES2015+ syntax
		"@babel/preset-react", //for react
		"@babel/preset-typescript", //for typescript
	],
	/*
		Babel's code transformations are enabled by applying plugins (or presets) to your configuration file.
	*/
	plugins: ["@babel/plugin-transform-runtime"],
};
