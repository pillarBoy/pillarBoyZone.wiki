var path = require('path')
var htmlWebpackPlugin = require('html-webpack-plugin')
var MiniCssExtractPlugin = require("mini-css-extract-plugin")
var ManifestPlugin = require('webpack-manifest-plugin')
var CleanWebpackPlugin = require('clean-webpack-plugin')
var createLangJson = require('../compiler/mycompiler')
var I18nWebpackPlugin = require('../compiler/I18nWebpackPlugin')


const lang = process.env.NODE_LANG || 'zh';

module.exports = {
  mode: 'production',
  module: {
    rules: [
      {
        test: /\.scss$/,
        use: [
          MiniCssExtractPlugin.loader,
          { loader: "css-loader", }, // 将 CSS 转化成 CommonJS 模块
          { loader: 'postcss-loader', 
            options: {
              sourceMap: false,
            }  
          },
          "sass-loader" // compiles Sass to CSS, using Node Sass by default
        ]
      }
    ]
  },
  plugins: [
    new CleanWebpackPlugin(),
    new ManifestPlugin(),
    new htmlWebpackPlugin({
      template: path.resolve(__dirname, '../index.ejs'), // 使用 ejs 文件是为了解决跟 html-loader 冲突
      filename: 'index.html',
      base: 'https://example.com/path/page.html',
      baseLang: `/${process.env.NODE_LANG}/`,
      minify: {
        collapseWhitespace: true,
        removeComments: true,
        removeRedundantAttributes: true,
        removeScriptTypeAttributes: true,
        removeStyleLinkTypeAttributes: true,
        useShortDoctype: true,
        // 包含 Google、Baidu、多个== 这些关键词的注释，不删除
        ignoreCustomComments: [/.*(Google).*/, /.*(Baidu).*/, /.*(\=\=+).*/],
        minifyJS: true
      }
    }),
    new MiniCssExtractPlugin({
      filename: "css/[name].[chunkhash].css",
      chunkFilename: "[id].css"
    }),
    new createLangJson({
      lang: process.env.NODE_LANG
    })
    // new I18nWebpackPlugin({
    //   langFiles: ['en', 'zh']
    // })
  ],
}