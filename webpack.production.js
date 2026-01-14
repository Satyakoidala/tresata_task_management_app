import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default {
	mode: "production",
	output: {
		path: path.resolve(__dirname, "dist"),
		filename: "[name]_[contenthash].js",
	},
};
