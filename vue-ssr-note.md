### nuxt & nginx 服务端渲染笔记

  - 1. 分类
    - a. 前端服务端(front-end server)，负责渲染前端html
    - b. 前端静态资源 static(html 、 css 、 js)，优化资源，减轻服务器压力
    - c. nginx配置、分发客户端请求，代理。
    - d. 前端API服务器（如果有的话）

  - 2. 常用包记录

    包名称 | 作用 
    :--|:--|
    cookie-universal-nuxt|解决 cookie 设置的兼容性问题
    axios | 发送ajax请求、proxy
    bodyparser | nodejs 中间件。对传入请求体，进行解析。
    cross-env | 跨平台设置环境变量（linux、windows、macos等平台）

  - 3. nuxt项目在分离 api服务 和 前端渲染服务 时要注意 设置代理等端口
  并且，在打包静态资源时，如果api服务分离出单独服务时，必须要在启动api服务的情况下，再去打包静态资源。