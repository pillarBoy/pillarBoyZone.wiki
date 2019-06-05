##### 最终期望：
  - 1.执行 `yarn i18n` 生成 `${lang}.json` 文件到 `i18n/lang` 文件夹
  - 2.翻译完毕后，配置 config (多国语言)文件，执行`yarn build:i18n`生成多个 ${lang}.html文件在dist文件夹内。

##### 遇到问题：
- [x] webpack执行生命周期不懂
- [ ] 暂时不知道loader执行顺序
- [x] 暂时不知道plugin执行顺序
- [x] 把现在已经实现的功能集成，无从下手

>思路：把现在已实现的功能，变成一个或者多个webpack的loader或plugin,在build的时候执行。

webpack plugin 笔记
  - 1.创建一个webpack plugin
    ```javascript
      function myPlugin(options) {

      }

      myPlugin.prototype.apply = function(compiler) {
        // emit 是 compiler的其中一个 生命钩子
        compiler.plugin('emit', 
          /* compilation 是另一个很重要的对象，后面说, 
           * callback 回调函数，必须执行， 必须执行，必须执行 重要的事情说三遍
           * 如果不执行，你会发现没有资源输出(-_-)(·_·)(0_0)(O_O)
           */
          function(compilation, callback) {
            // 做一些操作
          }
        )
      }
      module.export = myPlugin
    ```
    这就创建了一个plugin,是不是很简单呢。  

  - 2.compiler这个对象，这个只能去看[webpack中文文档](https://www.webpackjs.com/api/compiler-hooks/)了，有时间再写写
  - 3.compilation这个对象，也只能先看看[webpack中文文档](https://www.webpackjs.com/api/compilation-hooks/)了，有时间再写写


#####  目前已实现功能
  - [x] yarn start 启动 hrm 开发环境
  - [x] yarn build 可以把所需文件打包到dist文件夹
  - [x] 根据dist文件内到index.html生成 lang.json
  - [x] 元素添加i18n属性，属性的值就是生成的语言json的key name
  - [x] 根据一个指定的`${lang}.json`和dist的index.html模版生成`${lang}.html`，并把html里所有元素的i18n属性去除
  

##### 开发环境
    开发环境，没有特殊说明。yarn start 启动服务

##### 步骤
  - 1.dev环境正常开发
  - 2.为需要做国际化的元素加上 `i18n="key"` 属性,key就是将来导出的 json的属性名。
  - 3.开发完毕,先打包到`dist`文件夹,导出语言json,

---
#### 总结
  由于一开始没有想着用webpack plugin实现，所以用nodejs写了一套，虽然说走了弯路，但是也学习到很多东西

  - 1.html-loader和html-webpack-plugin使用，可能会产生一些冲突，比如htmlwebpackplugin使用一些模版变量，结合html-loader后，那些模版变量会失效。
    解决方案：
    把模版html文件切换为 ejs文件。如果只要解决冲突，这样做就可以了。    

  - 2.html里面的img的src图片加载不出来，本来使用html-loader就可以的。但是为解决冲突，不使用html模版了，ejs要用 `underscore-template-loader`把src处理一下。

  - 3.nodejs `fs`文件处理模块非常好用，但是还有一个更强大的`fs-extra`可以结合一起使用。


[代码](./webpack-i18n)还没整理，有时间我会再整理到更清晰一些。
