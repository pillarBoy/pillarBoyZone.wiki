var path = require('path')
var config = require('./config')

const webpackBase = {
  entry: config.entry || './src/index.js',
  output: config.output || {
    path: path.resolve(__dirname, '../dist'),
    filename: './js/[name].[hash].js',
    // publicPath: '/public/'
  },
  resolve: {
    alias: {
      '@': path.resolve('src')
    },
    extensions: [".ts", ".tsx", ".js"]
  },
  module: {
    rules: [
      // file
      {
        test: /\.(png|jpg|gif|ttf|woff2?|eot|svg)$/,
        use: [ 
          { 
            loader: 'file-loader', 
            options: { 
            outputPath: 'imgs', 
            limit: 10000,
            filename: '[path][name].[hash].[ext]' 
            } 
          } 
        ]
      },

      // font
      {
        test: /\.(ttf|woff2?|eot|svg)$/,
        use: [ { loader: 'file-loader', options: { outputPath: 'font', filename: '[path][name].[hash].[ext]' } } ]
      },

      // ejs
      {
        test: /\.(ejs|html)$/,
        use: [
          {
            loader: 'underscore-template-loader',
            options: {

            }
          }
        ],
        exclude: [/node_modules/, /dist/, /webpack/, /src/]
      },

      {
        test: /\.html/,
        use: [
          {
            loader: 'html-loader'
          }
        ]
      },

      // babel
      {
        test: /\.m?jsx?$/,
        exclude: /(node_modules|bower_components)/,
        use: { loader: 'babel-loader', options: { presets: ['@babel/preset-env'] } }
      },
      // typescript
      { test: /\.tsx?$/, loader: "ts-loader" }
    ]
  },
}

// eslint
if (config.eslint) {
  webpackBase.module.rules.push(
  {
    test: /\.(js)$/,
    loader: 'eslint-loader',
    options: {
      formatter: require("eslint-friendly-formatter")
    },
    include: [path.resolve(__dirname, '../src')]
  })
}

// tslint
if (config.tslint) {
  webpackBase.module.rules.push(
  {
    test: /\.(ts)$/,
    loader: 'eslint-loader',
    options: {
      formatter: require("eslint-friendly-formatter")
    },
    include: [path.resolve(__dirname, '../src')]
  })
}

module.exports = webpackBase;