export default {
	extends: ["stylelint-config-standard"],
	rules: {
		"at-rule-no-unknown": null,
		"no-descending-specificity": null,
		"color-function-notation": null,
		"alpha-value-notation": "percentage",
		"keyframes-name-pattern": "^[a-z]([a-z0-9-]*[a-z0-9])?$",
		"selector-class-pattern":
			"^([a-z][a-z0-9]*(-[a-z0-9]+)*|[a-z]([a-z0-9-]*[a-z0-9])?)(__([a-z0-9]*(-[a-z0-9]+)*)?(--([a-z0-9]*([-_][a-z0-9]+)*))?)?$",
		"font-family-name-quotes": "always-unless-keyword",
	},
};
