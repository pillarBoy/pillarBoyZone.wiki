### electron 聊天室实现踩坑记录

接到一个任务，要做一个跟pc版微信一样的聊天室application.然后就开始了electron之旅。

> 业务代码，不能开源，所以不能提供源码，不过一些解决问题的核心代码，我会单独展示到文档内

做出来的效果如下.

![image-20190830155227564](./imgs/image-20190830155227564.png)



##### 第一步使用electron-quick-start了解项目

主要帮助手段 [electron官方文档](https://electronjs.org/docs) 

Electron 主要分为两个进程，main主进程和 render 渲染进程。然后API有Main 进程模块、 render进程模块和两个进程公共的模块。这些模块还是要大概了解一下，特别是使用了 [vue-electron](https://simulatedgreg.gitbooks.io/electron-vue/content/cn/) 的项目，前期还是要注意一，这里面有一些坑，后面我会详细讲到。

由于官方文档已经非常详细了，我不对每个API进行详细描述和说明，只记录本次electron遇到的一些问题和解决方案。

1. [vue-electron](https://simulatedgreg.gitbooks.io/electron-vue/content/cn/) 踩坑之模版electron版本过低

   跟着vue-eletron官网步骤创建的项目，默认是使用electron@2.0.4版本的，但是官方文档已经是6.0.3了 `(编辑此时日期为 2019-08-30)` 如果跟着文档，使用了2.0.4版本的electron，很多功能无法实现。所以我升级了electron。
   ![image-20190830144532715](./imgs/image-20190830144532715.png)

2. [vue-electron](https://simulatedgreg.gitbooks.io/electron-vue/content/cn/) 踩坑之devtools 版本过低，并且不需要引入 electron-debug 模块

   为什么不需要引入这个模块？因为6.0.3自带有调试模块，而且更好用。只需要在main进程里面调用BrowserWindow的openDevTools方法即可打开，或者在调试时使用 `commonOrCtrl +alt+i`快捷键打开调试界面，跟chrome一样。

   ./src/main/index.dev.js 需要修改,把那两个不需要的模块注释调

   ```js
   // Install `electron-debug` with `devtron`
   // require('electron-debug')({ showDevTools: true })
   
   // // Install `vue-devtools`
   // require('electron').app.on('ready', () => {
   //   let installExtension = require('electron-devtools-installer')
   //   installExtension.default(installExtension.VUEJS_DEVTOOLS)
   //     .then(() => {})
   //     .catch(err => {
   //       console.log('Unable to install `vue-devtools`: \n', err)
   //     })
   // })
   
   // Require `main` process to boot app
   require('./index')
   ```

   

3. 使用Menu模块注意事项

   如果使用了Menu.setApplicationMenu方法，一定要注意把复制粘贴事件添加上，否则整个应用复制粘贴都失效了。我使用macos开发项目，遇到了这个问题。然后，如果真的要创建右键菜单，请使用 new Menu 和 append(menuItem)添加。

4. 使用了shortcut-capture截图插件，升级后使用不了。

   先说明原因，electron@6.0.3 screen模块不能通过下面代码使用了

   ```js
   const {screen} = require('electron')
   // screen....
   ```

   官方文档这么说的

   **注意:** 在 renderer/DevTools 中, `window.screen` 是一个保留的 DOM 属性, 因此编写 `let { screen } = require('electron')` 将不起作用。

   据说要使用下面的方法

   ```js
   const electron = require('electron')
   // electron.screen...
   ```
   
5. vue-electron build文件安装后白屏

   原因：只升级了electron 没有升级electron-builder(我使用的是electron-builder打包，如果你用的是其他，可能需要你自己去研究，不一定会遇到相同问题)

   解决方案：升级 electron-builder

   ```json
   "electron-builder": "^21.2.0",
   ```

6. Vue store使用不了或者说，使用方法对了，但是就是报错

   解决方案：修改 store 把createPersistedState和createSharedMutations去掉

   ./src/renderer/store/index.js

   ```js
   import Vue from 'vue'
   import Vuex from 'vuex'
   
   // import { createPersistedState, createSharedMutations } from 'vuex-electron'
   
   import modules from './modules'
   
   Vue.use(Vuex)
   
   export default new Vuex.Store({
     modules,
     plugins: [
       // createPersistedState(),
       // createSharedMutations()
     ],
     strict: process.env.NODE_ENV !== 'production'
   })
   ```

   我暂时没发现这两个模块怎么在主进程和渲染进程之间共享状态，不知道是不是升级后导致的，而且我感觉也没必要共享store，通过ipcMain 和 ipcRenderer事件通讯也是完全足够的。
   
7. require is undefined 这个主要是在render进程这边script里面使用了require方法

   这里只需要在new BrowserWindow这里添加配置webPreferences 就好，如下

   ```js
   mainWindow = new BrowserWindow({
       webPreferences: {
         nodeIntegration: true
       },
     // ... 添加上面这个配置
   })
   ```

   

上面基本属于vue-electron实现遇到的一些问题和解决方案，唯有第四点截图这里，我觉得有必要详细展开讲，其他的都是一些比较小的问题，上网搜一下也能搜到一堆答案。

下面讲一下这个聊天室实现过程遇到的一些问题和解决方案，算是一次实战总结吧。

1. 左上角最大/最小/关闭功能按钮

   这里是用了electron只带的,不过BrowserWindow配置了一个 frame: false 无边框模式，并且把titleBarStyle模式更改一下`hiddenInset`就可以，并没有使用自定义的方法。因为我发现，一开始隐藏了这3个按钮，在全屏后，点击退出全屏，这3个按钮又出来了，简直搞死人。
   
   ```js
   mainWindow = new BrowserWindow({
       webPreferences: {
         nodeIntegration: true
       },
       height: 723,
       width: 990,
       minWidth: 830,
       minHeight: 500,
       fullscreenable: true,
       titleBarStyle: 'hiddenInset',
       enableLargerThanScreen: true,
       skipTaskbar: true,
       acceptFirstMouse: true,
       frame: false,
       show: false
     })		
   ```
   
2. 快捷键注册

   我把所有的快捷键都抽离到了一个单独的模块 并且把事件也合并到了这个模块,然后在index里面统一注册。如下

   modules/index.js

   ```js
   import hotkeys from './hotkeys'
   // import screenCapture from '../utils/screen-capture'
   const {screenCapture, captureScreen} = require('./screen-capture/screenCapture')
   
   
   export default {
     /*
      * 快捷键
      * 每个key 的名字是快捷键组合
      * 在index的 快捷键，因为 events 与 hotkeys有公用function
      * 
     */
     hotkeys: {
       ...hotkeys,
       // 
       'ctrl+alt+a'() {
         captureScreen()
       }
     },
     /* 
      * 事件
      * 每一个事件 相等于 ipcMain.on(event, (event, msg) => {})
      * exp：screen-shot(event?, msg?)
     */
     events: {
       // 截图事件
       'screen-shot'(e) {
         captureScreen()
       },
       'capture-screen'(e, { type = 'start', url }) {
         if (type === 'complete') {
           e.sender.send('get-capture', url)
         }
       }
     }
   }
   ```

   main/index.js 截图这个事件，因为有需要单独处理的事件，我对它进行了特殊照顾

   ```js
   // 注册 快捷键
     forEach(hotkeys, key => globalShortcut.register(key, hotkeys[key]))
   
     // 注册事件
     forEach(events, key => {
       if (key === 'capture-screen') {
         ipcMain.on(key, (e, {type, url}) => {
           if (type === 'complete') {
             ipcEvent.send('get-capture', url)
           }
         })
       } else {
         ipcMain.on(key, events[key])
       }
     })
   ```

3. 无边框窗口拖动

   这个就很简单了，就是给需要拖动窗口的元素添加-webkit-app-region: drag; 样式 

   同时，允许拖动元素因为不能响应事件了，要给它里面需要响应事件的元素添加 -webkit-app-region: no-drag;样式排除它，让它可以响应事件。

   我做了两个组件

   Drag.vue

   ```vue
   <template>
     <div class="drag-siderbar">
       <slot></slot>
     </div>
   </template>
   <style scoped>
   .drag-siderbar {
     -webkit-app-region: drag;
   }
   </style>
   ```

   NoDrag.vue

   ```vue
   <template>
     <div class="no-drag">
       <slot></slot>
     </div>
   </template>
   <style lang="css" scoped>
   .no-drag, .no-drag * {
     -webkit-app-region: no-drag;
   }
   </style>
   ```
  > 如果你发现，使用了这个css，但是这个元素依然拖动无效，或者点击事件无效，请查看一下调试界面是否跟主窗口在同一个窗口内。我这边到效果是，主窗口和调试窗口在相同到视窗内，这个样式就是失效的。

4. 类似微信PC版的富文本框

   使用的是html 元素的contenteditable=true这个属性做的富文本框功能

   这里是实现的功能有

   - [x] 粘贴板图片粘贴
   - [x] 截图图片，自动添加
   - [x] 图片/文本插入
   - [x] @成员列表，在@焦点位置弹出成员列表框
   - [x] 插入文本/图片，焦点自动移动到最后

   这里需要说明的就是@成员列表时，成员列表要在焦点位置上方显示。如何获得焦点在屏幕内的位置？

   我一开始以为electron 里面的光标位置可以获得这个焦点位置，其实不是，electron的光标，就是鼠标光标的位置而已。想了好久，用了个取巧的方案获得焦点位置。

   用户按下@按键时，阻止浏览器默认行为，不自动添加@,而是手动insert一个@文本，因为window.getSelection这个对象有inserNode方法，可以插入元素。在插入这个元素同时，我给这个@文本元素添加了可识别表示 data-at="0"，然后就通过属性选择器找到这个@了，然后就可以做列表展示操作了。

   目前做的功能还是比较弱的，不过只要能获取到位置，其他问题应该都不算太难。



以下是这次经历的参考博客，感谢无私奉献的人。

[码农 从零开始用 electron 手撸一个截屏工具](https://www.codercto.com/a/30409.html) 

 [CSDN  html5+js 进行录音](https://blog.csdn.net/suduchengzhang/article/details/85292614)

 [CSDN  contenteditable实现编辑器,光标、输入法处理，emoji的显示和转换存储](https://blog.csdn.net/lqyygyss/article/details/81773516) 

 [简书 Electron 无边框窗口的拖动](https://www.jianshu.com/p/96327b044e85) 

