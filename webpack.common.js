import path from "path";
import { fileURLToPath } from "url";
import HTMLWebpackPlugin from "html-webpack-plugin";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default {
	entry: {
		index: path.resolve(__dirname, "index.tsx"),
	},
	output: {
		path: path.resolve(__dirname, "dist"),
		filename: "[name].js",
		clean: true,
		assetModuleFilename: "[name][ext]",
	},
	target: "web",
	resolve: {
		extensions: ["*", ".ts", ".tsx", ".js", ".jsx"],
	},
	module: {
		rules: [
			{
				test: /\.css$/i,
				exclude: /node_modules/,
				use: [
					{
						loader: "style-loader",
					},
					{
						loader: "css-loader",
						options: {
							sourceMap: true,
						},
					},
				],
			},
			{
				test: /\.(ts|tsx|js|jsx)$/,
				exclude: /node_modules/,
				use: "babel-loader",
			},
			{
				test: /\.svg$/,
				issuer: /\.[jt]sx?$/,
				use: [
					{
						loader: "@svgr/webpack",
						options: {
							// This ensures the default export is the React component
							exportType: "default",
						},
					},
				],
			},
			{
				test: /\.(png|jpg|jpeg|gif|webp)$/i,
				type: "asset/resource",
			},
		],
	},
	plugins: [
		new HTMLWebpackPlugin({
			title: "Tresata Task Management App",
			favicon: "",
			filename: "index.html",
			template: "src/pages/homepage.html",
		}),
	],
};
