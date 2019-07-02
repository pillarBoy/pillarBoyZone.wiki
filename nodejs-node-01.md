### nodejs 笔记01

- 1.module
  ```javascript
    // 输入
    var moModule = require('fs')

    // 输出 
    module.export = let string = 'this is string.';

    module.export = function MyModule() {
      return 'this is function'
    }

    module.export class MyModule{
      init() {
        console.log('this is class module')
      }
    }
  ```

- 2.Buffer 缓冲器 **(什么是buffer?我现在也不知道)**
  ```javascript
    // 创建一个 buffer
    const bf = Buffer.alloc(10)

    // 查看一个二进制的buffer的内容
    var bfStr = bf.toString();
    console.log(bfStr);// 10
  ```

- 3.http模块

  - a.启动一个服务
  ```javascript
    var http = require('http')
    var app = http.createServer((request, response) => {
      response.end('服务启动了')
    })
    app.listen(3000, (err) => {
      if(err) console.log(err)
      console.log('服务启动了， port: 3000')
    })
  ```
  - b.express router
  ```javascript
    var http = require('http')

    var router = {}
    var app = http.createServer((req, res) => {
      
    })
  ```
