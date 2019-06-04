### vue 笔记

  - 1. 高级组件
  参考[cube-ui createAPI](https://didi.github.io/cube-ui/#/zh-CN/docs/create-api) 的方法，实现一个自己的 `create`方法
    code 实现方法
    ```javascript
      function create(Vue, Component, props) {
        const interface = new Vue({
          render(h) {
            return h(Component, { props })
          } 
        }).$mount()
        // 手动挂载到body
        document.body.appendChild(interface.$el)
        // 返回 组件实例
        const MyComponent = interface.$children[0]
        // 编辑remove 接口
        MyComponent.remove = function() {
          document.body.removeChild(interface.$el)
          interface.$destroy()
        }
        return MyComponent
      }
    ```
    > 传入Vue,为了实现一个新到Vue实例。这样做的好处是，没次创建的全局组件都是一个单独的Vue实例，隔离了其他组件的干扰，
    并且不干扰项目主实例内部的任何内容，并且在最后销毁时，仅作用于组件本身，不对其他组件有任何干扰。

    exp:
    ```html
      <html>
        <head></head>
        <body>
          <div id="app"></div>
          <script src="./main.js"></script>
        </body>
      </html>
    ```
    main.js
    ```javascript
      const component = {
        props: [],
        template: `<button>按钮</button>`
      }
      new Vue({
        data: {}
      }).$mount('#app')
    ```