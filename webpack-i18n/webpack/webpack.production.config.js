var path = require('path')
var htmlWebpackPlugin = require('html-webpack-plugin')
var MiniCssExtractPlugin = require("mini-css-extract-plugin")
var ManifestPlugin = require('webpack-manifest-plugin')
var CleanWebpackPlugin = require('clean-webpack-plugin')
var UglifyJsPlugin = require('uglifyjs-webpack-plugin')

var createLangJson = require('../compiler/mycompiler')
var I18nWebpackPlugin = require('../compiler/I18nWebpackPlugin')

const lang = process.env.NODE_LANG || 'zh';

var webpackModule = {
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
  optimization: {
    // minimize: true,
    minimizer: [new UglifyJsPlugin({
      test: /\.(js|ts)$/,
      exclude: /\/node_modules/,
      parallel: true,
      uglifyOptions: {
        compress: {
          drop_debugger: true,
          drop_console: true
        }
      }
    })],
  },
  plugins: [
    new CleanWebpackPlugin(),
    new ManifestPlugin(),
    new htmlWebpackPlugin({
      template: path.resolve(__dirname, '../public/index.ejs'), // 使用 ejs 文件是为了解决跟 html-loader 冲突
      filename: 'index.html',
      baseLang: `/${lang}/`,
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
  ],
}

if (process.env.i18n === 'create') {
  webpackModule.plugins.push(new createLangJson({
    lang: lang
  }))
}

if (process.env.i18n === 'build') {
  webpackModule.plugins.push(
    new I18nWebpackPlugin({
      langFiles: ['en', 'zh']
    })
  )
}

module.exports = webpackModule;