var path = require('path')
var fs = require('fs')
var fse = require('fs-extra')
var { JSDOM } = require('jsdom')

// 语言包
// var zh = require('./lang/zh.json')
// var en = require('./lang/en.json')

// 实现把模板文件中文 抽取到 json
var config = {
  // 
  i18nHtml: path.resolve(__dirname, '../dist/index.html'),
  langPath: '../dist', 
  path: './lang'
}

// read file
function readFile(url, fileCode, cb) {
  fs.readFile(url, fileCode, (err, fileString) => {
    const jsdom = new JSDOM(fileString)
    cb(err, jsdom.window, jsdom)
  });
}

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

// 创建 json 文件
function createLangJson() {
  var lang = {
    lang: 'zh'
  }

  // 获取模版文件
  readFile(config.i18nHtml, 'utf8', (err, window) => {
    if (err) throw err;
    // 获取数据
    mapEle(window.document, function (child) {
      // 处理 i18n 内容
      var i18n = child.getAttribute('i18n')
      if (i18n) {
        // meta
        if (child.nodeName === 'META') {
          lang[i18n] = child.getAttribute('content');
        }
        else {
          lang[i18n] = child.innerHTML;
        }
      }
    })

    // 生成JSON 文件
    function createJson(lang) {
      fse.writeJson(path.resolve(__dirname, config.path, 'zh.json'), lang)
        .then(() => {
          console.log('lang/zh.json 创建成功');
        })
        .catch(err => {
          console.log(err, 'json 创建失败')
        })
    }

    // 检验路径文件夹是否存在， 如果不存在，会创建文件夹, 
    fs.exists(path.resolve(__dirname, config.path), function (exists) {
      if (exists) {
        createJson(lang);
      } else {
        fs.mkdir(path.resolve(__dirname, config.path), { recursive: true }, (err) => {
          if (err) console.log(err)
          // 
          createJson(lang);
        })
      }
    })
  })
}

// 把语言写入html
function replacelang(json, lang) {
  readFile(config.i18nHtml, 'utf8', (err, window, jsdom) => {
    if (err) console.log(err)
    mapEle(window.document, (child) => {
      // 为html加入lang
      if (child.nodeName === 'HTML') {
        child.setAttribute('lang', json.lang);
      }

      let i18n = child.getAttribute('i18n');

      if (json[i18n]) {
        if (child.nodeName === 'META') {
          child.setAttribute('content', json[i18n]);
        } else {
          child.innerHTML = json[i18n];
        }
        child.removeAttribute('i18n');
      }
    })

    // 创建新模版
    function writeHtml() {
      fs.writeFile(path.resolve(__dirname, `./${config.langPath}/${lang}.html`), jsdom.serialize(), (err) => {
        if (err) throw err;
        console.log('success');
      })
    }

    // 
    fs.exists(path.resolve(__dirname, './'+config.langPath), function(exists) {
      if (exists)  {
        writeHtml()
      } else {
        fs.mkdir(path.resolve(__dirname, `./${config.langPath}`), { recursive: true }, (err) => {
          writeHtml()
        })
      }
    })
  })
}

// 创建 json 文件
if (process.env.NODE_TYPE === 'json') {
  createLangJson()
}

// if (process.env.NODE_TYPE === 'html') {
//   replacelang(zh)
// }

var langJson = null;
process.argv.forEach(arg => {
  if (arg.match(/html/)) {
    var lang = arg.replace(/html=/g, '')
    var json = './lang/'+lang+'.json';
    langJson = require(json)
    replacelang(langJson, lang)
  }
})


