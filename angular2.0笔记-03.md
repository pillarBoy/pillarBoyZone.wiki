# angular2.0 笔记

### angular form表单验证
>由于之前本人一直使用的是数据模型验证方式，这次看了angular的基于原生H5的表单验证，感觉有些情况下用这种方式，事半功倍，因此记录一下，非常有用。


```html
  <form #myForm="ngForm">
  <div>
    <input type="text" 
    autocomplete="false"
    required 
    name="uName" 
    #uName="ngModel" 
    pattern="[a-zA-Z0-9]{6,12}"
    [(ngModel)]="login.uName" />
    <div *ngIf="uName.invalid && (uName.dirty || uName.touched)">
      <p *ngIf="uName.errors?.required">用户名不能为空</p>
      <p *ngIf="uName.errors?.pattern">用户名只能是6~12位大小写字母+数字</p>
    </div>
  </div>
  <br>
  <div>
    <input 
      type="password" 
      name="uPwd" 
      required
      #uPwd="ngModel"
      [(ngModel)]="login.password">
    <div *ngIf="uPwd.invalid && (uPwd.dirty || uPwd.touched)">
      <p *ngIf="uPwd.errors?.required">密码不能为空</p>
    </div>
  </div>
  <br>
  <button type="submit" [disabled]="myForm.invalid">login</button>
</form>
```

上面是一个简单的登录例子，这里有几个地方值得注意

- name属性 必须有,否则会报错
>If ngModel is used within a form tag, either the name attribute must be set or the form   
control must be defined as 'standalone' in ngModelOptions.

- [(ngModel)]="xxx" 也必须有，否则也报错
>Template parse errors:
There is no directive with "exportAs" set to "ngModel"

然后讲解一下这个用法，其实是非常简单的用法，但是对于繁杂的表单验证，我们可以剩下很多手动验证的时间，提高开发效率。

- 验证 `required`   
  `required`是html自带的验证属性，只要在`input`标签 加上此属性，然后就可以通过 ng的模版(#开头声明的变量)变量去访问此输入框的一些输入状态。
  访问`required`的验证结果,可以通过 `模板变量.errors.required` 方式访问。  
<br>
- 至于上面例子里的 `uPwd.errors?.required` 这个`?`问号，其实是一种判空语法。这个语法，会先判断uPwd是否有errors属性，如果error存在才会执行访问errors的required 属性

- `pattern` 验证
pattern 属性接受一个字符串、正则(不需要两边的`/`),然后ng会根据你给的规则作出校验，校验错误，会返回一个错误
上面的例子 `name=uName` 的input，uName.error?.pattern 就是返回的错误

- 自定义校验
这个需要重新找个时间单独写一章说明。
