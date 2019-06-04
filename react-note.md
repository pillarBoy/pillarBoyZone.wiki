### react 笔记

- 1.Function Component & Class Component
  - Function Component 函数式组件
    > 函数式组件，函数的参数就是组件的属性，返回的jsx带标签部分就是呈现到视图的内容。
    ```javascript
    function Hello(props) {
      return (
        <div>props.text</div>
      )
    }

    class App extents Component {
      constructor(){
        supper()
        this.state = {
          msg: 'Hello'
        }
      }
      render() {
          return (
            <div>
              {/* 这里的text就是 Hello 组件的属性 */}
              <Hello text={this.state.msg} />
            </div>
          )
      }
    }
    ```
  - Class Component 有状态(state)组件
    > 类组件，可以在constructor里创建 state，并且在组件渲染函数中使用
    ```javascript
      class MyComponent extents Component {
        constructor() {
          supper()
          this.state = {
            testMsg: 'string'
          }
        }
        render() {
          return (<div>
            {this.state.testMsg}
          </div>)
        }
      }
    ```

- 2.redux基本用法
  react使用redux需要搭配react-redux一起使用
  - 安装 `npm install redux react-redux -S`
  - 使用
    - 第一步 创建store 
    store.js
    ```javascript
      import {createStore} from 'redux'

      export const store = createStore(
        function(state={msg: 'Hello'}, action){
          swicth(action.type) {
            case 'changeMsg': state.msg = action.payload; break;
            case 'resetMsg': state.msg = 'Hello'; break;
          }
        },
        // 这里可以放中间件
      )
    ```
    - 第一步，需要借助 react-redux提供的上下文 `Provider` 把store传递到自组件中。
    没使用redux前
    ```javascript
      import {Component} from 'react'

      function MyComponent(msg) {
        return (<div>{msg}</div>)
      }
      class App extents Component {
        constructor() {
          supper()
          this.state = {
            msg: 'Hello'
          }
        }
        render() {
          return (
            <div>
              <MyComponent msg={this.state.msg}>
            </div>
          )
        }
      }
    ```
    加入redux后
    ```javascript
      import {createStore} from 'redux'
      import {connect} from 'react-redux'

      const store = createStore(function(state = {msg: ''}, action) {
        switch (action.type) {
          case 'getMsg': return state.msg;
          case 'changeMsg': state.msg = action.payload; break;
        }
      })
      const MyComponent = connect({msg: state => state.msg})(function({msg}) {
        return (<div>
          {msg}
        </div>)
      })

      class App extents Component {
        constructor() {
          supper()
        }
        render() {
          return (<Provider store={store}>
            <MyComponent />
          </Provider>)
        }
      }
    ```

    - 第二步
