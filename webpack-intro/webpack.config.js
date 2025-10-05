const path = require("path");

module.exports = {
  context: path.resolve(__dirname, "./src"), //Folder to get files
  mode: "development",
  devtool: "inline-source-map",
  optimization: {
    sideEffects: false, //checks if we want to honor sideEffect properties from modules package.js
    providedExports: true, //default to true in prod move
    usedExports: true, //default to true in prod move (removes un used code)
    minimize: true, //default to true in prod move
    // minimizer: ['...', new plugin()] // JS, CSS, HTML
  },
  entry: "./entry.js",
  //entry: ["./entry.js", "./entryTwo.js"], //Root file of the project //Does not create multiple files
  /*
  entry: {
    pageOne: './entry.js',
    pageTwo: './entryTwo.js'
  }, //Duplicates code
  */
  /*
  entry: {
    pageOne: {
      import: "./entry.js",
      dependOn: "shared",
    },
    pageTwo: {
      import: "./entryTwo.js",
      dependOn: "shared",
    },
    shared: "./shared.js",
  }, //Multiple pages shared code
  */
  output: {
    iife: true,
    clean: true,
    filename: "[name].js",
    path: path.resolve(__dirname, "dist"), //Folder to put the bundled files
  },
  watchOptions: {
    //ignored: path.resolve(__dirname, "node_modules"),
    ignored: ["**/node_modules"],
  },
  devServer: {
    port: 8080,
    hot: true,
    static: [
      {
        directory: path.resolve(__dirname, "public"),
        watch: true,
        publicPath: "/",
      },
      {
        directory: path.resolve(__dirname, "style"),
        watch: false,
        publicPath: "/style/",
        serveIndex: false,
      },
    ],
  },
};
