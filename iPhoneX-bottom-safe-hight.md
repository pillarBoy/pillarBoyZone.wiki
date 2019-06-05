### iPhone X底部虚拟横条安全区域css样式设置
  env 和 constant 只有设置了 viewport-fit=cover 的情况下才能生效。


  - env,content 

  ```scss
  .iphone-contain {
    height: 50px;

    @supports (height: calc(50px + constant(safe-area-inset-bottom))) {
      height: calc(50px + constant(safe-area-inset-bottom));
    }
  
    @supports (height: calc(50px + env(safe-area-inset-bottom))) {
      height: calc(50px + env(safe-area-inset-bottom));
    }
  }
  ```

  参考文档
  [MDN web docs](https://developer.mozilla.org/en-US/docs/Web/CSS/env)
  [适配iphoneX影响了其他ios手机](https://segmentfault.com/q/1010000012391070)