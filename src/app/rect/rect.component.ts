import { Component, EventEmitter, Input, model, Output } from '@angular/core';

@Component({
  selector: 'app-rect',
  standalone: true,
  imports: [],
  templateUrl: './rect.component.html',
  styleUrl: './rect.component.css',
})
export class RectComponent {
  
	// @Input({required: true}) size!: {width: string; height: string;}
	// @Output() sizeChange = new EventEmitter<{width: string; height: string;}>();

	size = model.required<{width: string; height: string;}>();

// method update
onReset() {
  this.size.update(current => ({
    width: '200',
    height: '100'
  }));
}
// method set
  // onReset() {
  //  this.size.set ({
	// 	width: '200',
	// 	height: '100'
	//  })
  // }


}
