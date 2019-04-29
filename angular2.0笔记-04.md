# angular2.0 笔记

### 如何实现自定义的双向数据绑定

#### am-comp html
```html
<div>
  <p>{{comContent}}</p>
  <div>
    <button (click)="change()">在内部改变</button>
  </div>
</div>
```

#### am-comp ts
```javascript
import { Component, OnInit, Output, Input, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-am-comp',
  templateUrl: './am-comp.component.html',
  styleUrls: ['./am-comp.component.css']
})
export class AmCompComponent {
  @Output() comContentChange =  new EventEmitter();

  private _comContent: string;
  @Input() 
    set comContent (v) {
      if (v === this._comContent) return;
      this._comContent = v;
      this.comContentChange.emit(v);
    }
    get() {
      return this._comContent;
    }

  change() {
    this.comContent = '已经在组件内部改变为默认了';
  }
}

```

#### app html
```html
<div>
  <h1>angular app</h1>
  <p>{{str}}</p>
  <app-am-comp [(comContent)]="str"></app-am-comp>
  <div>
    <button (click)="change()">改变</button>
  </div>
</div>
```

#### app ts
```javascript
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'comp';
  str = '父元素的字符串';

  change() {
    this.str = '在父组件更改了内容';
  }
}

```

上面的例子里只有一个地方是非常值得注意的，`am-comp ts` 里面有一个 `comContentChange`, 它的特点就是以 `Change`结尾，然后他前面就是需要实现双向绑定的属性名.
比如 `value` 是需要实现双向数据绑定的属性，那EventEmitter就必须是 ` @Output() valueChange = new EventEmitter()`这个 valueChange 必须是这个名字。虽然很诡异，我暂时也还没查到文档在哪里说明，网上百度一下看到了这个说明。

*** 本节代码路径 ./form-validation/projects/comp  ***