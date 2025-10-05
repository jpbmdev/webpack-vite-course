const path = require("path");
const html = require("html-webpack-plugin");

module.exports = {
  context: path.resolve(__dirname, "src"), //Folder to get files
  mode: "production",
  //entry: "./entry.js", //Single page
  entry: {
    //Multi page
    pageOne: {
      import: "./entry.js",
      dependOn: "shared",
    },
    pageTwo: {
      import: "./entryTwo.js",
      dependOn: "shared",
    },
    shared: "lodash",
  },
  optimization: {
    chunkIds: "named",
    splitChunks: {
      minSize: 2000,
      chunks: "async", //async, all, intial controlls which chunks are optimized
    },
  },
  plugins: [
    /* Single Page
    new html({
      //Creates the index.js and automatically injects the scripts required
      fileName: "index.html",
      minify: false, // true under prod mode
      inject: "body",
      title: "by htmlWebpackPlugin",
      template: "./template.html",
    }),
    */
    new html({
      //Multi Page
      //Creates the index.js and automatically injects the scripts required
      filename: "pageOne.html",
      chunks: ["pageOne", "shared"],
      minify: false, // true under prod mode
      inject: "body",
      title: "by htmlWebpackPlugin",
      template: "./template.html",
    }),
    new html({
      //Creates the index.js and automatically injects the scripts required
      filename: "pageTwo.html",
      chunks: ["pageTwo", "shared"],
      minify: false, // true under prod mode
      inject: "body",
      title: "by htmlWebpackPlugin",
      template: "./template.html",
    }),
  ],
  output: {
    //npx webpack
    asyncChunks: true, //default true
    clean: true,
    filename: "[name].ini.js", //inital chunk
    chunkFilename: "[id].chunk.js",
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
