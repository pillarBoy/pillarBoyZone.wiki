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
    this.str = '在父组件更改了内容'
  }
}
