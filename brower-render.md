<script src="https://unpkg.com/mermaid@8.0.0/dist/mermaid.min.js"></script>

### 浏览器渲染机制复习笔记

> 浏览器渲染流程图(简化版)

```mermaid
  graph LR
    html[HTML] -.浏览器解析.-> DT[document tree DOM树]
    DT -.-> RT((render tree渲染树))

    css[CSS] -.浏览器解析.-> CSTR[style Rules CSS模型]
    CSTR -.-> RT
    RT -.-> RTP(painting 绘制)
    RTP -.-> DP((display 显示))

  classDef green fill:#0ac,stroke:#ccc,stroke-width:1px;
  class html,DT,css,CSTR,RT,RTP,DP green;
```  

  - 1.浏览器将HTML 解析成 DOM tree
  - 2.浏览器将CSS 解析成 style Rules
  - 3.将两者关联，生成Render tree
  - 4.Layout根据Render tree计算每个节点的信息
  - 5.Painting 根据计算好的信息绘制整个页面

### 回流 & 重绘
【回流】当render tree中的某些或全部元素因为大小、位置、可见状态、内容变化等改变，引发浏览器重新渲染，这个过程称为回流 <b>(reflow)</b>。
每个页面至少需要一次回流，第一次回流是发生在页面第一次加载完成时。  

【重绘】当render tree中的一些元素需要更新属性，就会发生重绘。

**回流必定引发重绘，重绘不一定会有回流。**
> 比如更新元素的background-color或者color这些属性，元素没有发生位置、可见属性(增加、删除、显示、隐藏)、内容、大小变化，所以没有发生回流。

手动触发重绘：
当访问offsetTop, offsetLeft, offsetWidth, offsetHeight, scrollTop, ScrollWidth, scrollHeight, clientTop, clientLeft, clientWidth, clientHeight, getComputedStyle()这些属性或方法是，浏览器会进行一次计算，强制进行一次重绘。


> 浏览器渲染流程

```mermaid
  graph LR
    DOM -.-> DS(DOM tree)
    html[HTML] -.-> hParser[HTMl <br/> Parser]
    hParser -.-> DS

    DS -.-> ACM{attachment}
    
    css[style <br/> sheets] -.-> cssp[css parser]
    cssp -.-> CTRS[style Rules]
    CTRS -.-> ACM

    LAO[layout] -.-> RT
    RT -.-> LAO
    
    ACM -.-> RT((render tree))

    RT -.-> PT((painting))
    PT -.-> DY>dispay]

  classDef blue fill:#0ac,stroke:#ccc,stroke-width:1px;
  classDef green fill:#ac0,stroke:#ccc,stroke-width:1px;
  classDef red fill:#a20,stroke:#ccc,stroke-width:1px,color:#fff;
  classDef occ fill:#f2a,stroke:#ccc,stroke-width:1px,color:#fff;
  classDef gray fill:#000,stroke:#ccc,stroke-width:1px,color:#fff;

  class html,hParser,DOM,LAO,css,cssp,CTRS blue;
  class ACM red
  class DS green
  class RT,PT occ
  class DY gray

```
#### 一句话总结
浏览器把 html 整理成 DOM tree, 把style sheets 整理成 style Rules,
然后根据 DOM tree & style Rules 生成 render Tree，Layout根据 Render Tree 计算每个节点的信息，最终丢给 Painting 去执行绘制到页面上。


> <font style="font-size:12px;"><a href="https://mermaidjs.github.io/">* mermaid流程图 官网</a></font>
