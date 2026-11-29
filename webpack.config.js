const path = require('path');

module.exports = {
	//entry: ['@babel/polyfill', './src/index.js'],
	entry: './src/index.js',
	module: {
		rules: [
			{
				test: /\.css$/i,
				use: ['style-loader', 'css-loader'],
			},
			{
				test: /\.scss$/i,
				use: ['style-loader', 'css-loader', 'sass-loader'],
			},
			{
				test: /\.(js|jsx)$/,
				exclude: /(node_modules|bower_components)/,
				use: ['babel-loader'],
			},
		],
	},
	resolve: { extensions: ["*", ".js", ".jsx"] },
	devServer: {
		static: {
			directory: path.join(__dirname, 'public/'),
			watch: true,
		},
		historyApiFallback: true,
	},
	output: {
		filename: 'main.js',
		chunkFilename: '[name].[contenthash].js',
		publicPath: '/',
		path: path.join(__dirname, 'public/'),
	}
};
