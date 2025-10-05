const path = require("path");

module.exports = {
  context: path.resolve(__dirname, "./src"), //Folder to get files
  entry: "./entry.js",
  output: {
    iife: true,
    clean: true,
    filename: "[name].js",
    path: path.resolve(__dirname, "dist"), //Folder to put the bundled files
  },
  watchOptions: {
    ignored: ["**/node_modules"],
  },
  devServer: {
    port: 8080,
  },
};
