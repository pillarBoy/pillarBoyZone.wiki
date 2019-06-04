var path = require('path')
var { JSDOM } = require('jsdom')

// 一个 JavaScript 命名函数。
function createLangJson(options) {
  this.options = options
};

// 循环每一个元素
function mapEle(el, doForChild) {
  let type = Object.prototype.toString.call(el)
  if (!type.match(/\[object HTML(.*)Element\]/) && type !== '[object Document]') {
    throw 'mapEle args must be a html node';
  }
  Array.from(el.children).forEach(child => {
    if (typeof doForChild === 'function') doForChild(child)
    if (child.children.length > 0) {
      mapEle(child, doForChild)
    }
  })
}

// 在插件函数的 prototype 上定义一个 `apply` 方法。
createLangJson.prototype.apply = function(compiler) {
  var { langFiles } = this.options
  // 指定一个挂载到 webpack 自身的事件钩子。
  compiler.plugin('emit', function(compilation, cb) {
    var htmlTemplate = '';
    // 遍历所有编译过的资源文件，
    // 对于每个文件名称，都添加一行内容。
    for (var filename in compilation.assets) {
      // 获取html内容
      if (/\.html$/.test(filename)) {
        htmlTemplate = compilation.assets[filename].source();
      }
    }

    langFiles.forEach(key => {
      var i18nLang = require(`${path.resolve(__dirname, '../i18n/lang', key+'.json')}`)
      
      const jsdom = new JSDOM(htmlTemplate)
      mapEle(jsdom.window.document, function(child) {
        // 处理 i18n 内容
        var i18n = child.getAttribute('i18n')
        if (i18n) {
          // meta
          if (child.nodeName === 'META') {
            child.setAttribute('content', i18nLang[i18n]);
          }
          else {
            child.innerHTML = i18nLang[i18n];
          }
          child.removeAttribute('i18n')
        }
      })
      
      var newHtml = jsdom.serialize()
      // 加入 新文件 
      compilation.assets[`${key}.html`] = {
        source: function() {
          return newHtml
        },
        size: function() {
          return newHtml.length;
        }
      }
    })

    cb()
  })
};

module.exports = createLangJson
