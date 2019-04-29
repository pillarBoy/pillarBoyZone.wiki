import { Component, OnInit, Output, Input, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-am-comp',
  templateUrl: './am-comp.component.html',
  styleUrls: ['./am-comp.component.css']
})
export class AmCompComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }
  private _comContent: string;
  @Output() comContentChange =  new EventEmitter();

  @Input() 
    set comContent (v) {
      if (v === this._comContent) return;
      console.log(v);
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
