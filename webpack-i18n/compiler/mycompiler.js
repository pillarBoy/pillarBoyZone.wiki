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
  var { lang } = this.options
  // 指定一个挂载到 webpack 自身的事件钩子。
  compiler.plugin('emit', function(compilation, callback) {
    var htmlTemplate = '';
    // 遍历所有编译过的资源文件，
    // 对于每个文件名称，都添加一行内容。
    for (var filename in compilation.assets) {
      // 获取html内容
      if (/\.html$/.test(filename)) {
        htmlTemplate = compilation.assets[filename].source();
      }
    }

    const jsdom = new JSDOM(htmlTemplate)

    var langJson = {}
    mapEle(jsdom.window.document, function(child) {
      // 处理 i18n 内容
      var i18n = child.getAttribute('i18n')
      if (i18n) {
        // meta
        if (child.nodeName === 'META') {
          langJson[i18n] = child.getAttribute('content');
        }
        else {
          langJson[i18n] = child.innerHTML;
        }
      }
    })

    var newHtml = JSON.stringify(langJson);
    compilation.assets[`../i18n/lang/${lang}.json`] = {
      source: function() {
        return newHtml
      },
      size: function() {
        return newHtml.length;
      }
    }

    callback()
  })
};

module.exports = createLangJson
