module.exports = {
  proxy: {
    "/proxy": {
      target: "http://159.138.38.208:80",
      pathRewrite: { '^/proxy': ''},
      changeOrigin: true
    }
  }
}