const path = require("path");
const html = require("html-webpack-plugin");

module.exports = {
  context: path.resolve(__dirname, "src"), //Folder to get files
  mode: "production",
  entry: "./page.js", //Single page
  plugins: [
    new html({
      //Creates the index.js and automatically injects the scripts required
      fileName: "index.html",
      minify: false, // true under prod mode
      inject: "body",
      title: "by htmlWebpackPlugin",
      template: "./template/template.html",
      favicon: "./assets/favicon.ico",
    }),
  ],
  module: {
    rules: [
      //Add this make files work if they are imported as js variables
      {
        test: /\.txt$/i,
        type: "asset/source", //raw-loader
      },
      {
        test: /\.(jpg|png|jpeg|gif)$/i,
        type: "asset/resource", //file-loader
      },
      {
        test: /\.svg$/i,
        type: "asset/inline", //url-loader
      },
    ],
  },
  output: {
    //npx webpack
    asyncChunks: true, //default true
    clean: true,
    filename: "[name].ini.js", //inital chunk
    chunkFilename: "[id].chunk.js",
    assetModuleFilename: "[name].[hash][ext]",
    path: path.resolve(__dirname, "dist"), //Folder to put the bundled files
  },
  watchOptions: { ignored: [path.resolve(__dirname, "node_modules")] },
  devServer: {
    //npx webpack serve
    static: {
      directory: path.join(__dirname, "public"),
    },
  },
};
