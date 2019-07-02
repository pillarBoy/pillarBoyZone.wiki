var path = require('path')
var webpack = require('webpack')
var htmlWebpackPlugin = require('html-webpack-plugin')
var FriendlyErrorsWebpackPlugin = require('friendly-errors-webpack-plugin')

var {proxy} = require('./proxy')
var lang = process.env.NODE_LANG || 'zh'

module.exports = {
  mode: 'development',
  output: {
    publicPath: '/public/'
  },
  devtool: "source-map",
  plugins: [
    new htmlWebpackPlugin({
      // path: "public",
      template: path.resolve(__dirname, '../public/index.ejs'),// './index.ejs', // 使用 ejs 文件是为了解决跟 html-loader 冲突
      // filename: `${lang}.html`
    }),
    new webpack.NamedModulesPlugin(),
    new webpack.HotModuleReplacementPlugin(),
    new FriendlyErrorsWebpackPlugin(),
  ],
  module: {
    rules: [
      {
        test: /\.(s?css)$/,
        use: [
          { loader: "style-loader"  }, // 将 JS 字符串生成为 style 节点
          { loader: "css-loader", }, // 将 CSS 转化成 CommonJS 模块
          { loader: 'postcss-loader', 
            options: {
              sourceMap: true ,
            }  
          },
          { loader: "sass-loader" }, // 将 Sass 编译成 CSS
        ]
      }
    ]
  },
  devtool: 'inline-source-map',
  devServer: {
    // contentBase: 'public',
    // contentBase: path.resolve(__dirname, 'public'),
    // publicPath: 'public',
    compress: false,
    overlay: {
      warnings: true,
      errors: true
    },
    host: '0.0.0.0',
    port: 5000, // open: 'Google Chrome',
    proxy,
  }
}