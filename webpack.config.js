import { merge } from "webpack-merge";
import commonConfig from "./webpack.common.js";
import devConfig from "./webpack.development.js";
import prodConfig from "./webpack.production.js";

export default (env) => {
	const config = env.development ? devConfig : prodConfig;
	return merge(commonConfig, config);
};
