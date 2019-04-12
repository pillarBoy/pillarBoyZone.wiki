# typescript 学习笔记

>本笔记参考自[前言·Typescript入门教程](https://ts.xcatliu.com/) 和 [Typescript 中文手册](https://typescript.bootcss.com/)

#### 1.typescript环境安装
执行命令安装
```
  npm install -g typescript
```
安装后在全局环境增加 `tsc`命令，这个命令可以执行编译ts文件，把ts文件编译为js文件。
编译某个ts文件,只需要执行
`tsc xxx.ts`
即可把 `xxx.ts` 编译成 `xxx.js`

#### 2.基本类型
类型指定通过 `:` 变量的类型，`:` 的前后有没有空格都可以。
`let hello: string = "this is string";`
上面例子`hello`指定类型为`string`类型。

  类型名| 值/exp | 说明 | demo
  --|--|-- | --
  boolean | true / false | 布尔类型，真或假 | `let isShow: boolean = false`
  number | 1234567890 | 数字类型,并且支持二进制、八进制、十进制、十六进制 | `let len: number = 123`
  string | 'hello word' | 字符串,双引号、单引号、反引号包围都内容 | `let name : string = "pillar"`
  array | [] | 数组 | `let arr: array = [1,2,3,4]`
