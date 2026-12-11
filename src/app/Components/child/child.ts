import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, AfterViewInit, AfterViewChecked, AfterContentInit, AfterContentChecked, DoCheck} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Sec } from '../sec/sec';
import { Home } from '../home/home';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-child',
  imports: [CommonModule, RouterModule],
  templateUrl: './child.html',
  styleUrl: './child.scss',
})
export class Child {
  @Input() childString: string = '';
  // EventEmitter to notify the parent component, think of it like a function
  @Output() notify = new EventEmitter(); 

  SendMessage() {
    //here we are calling the notify EventEmitter to send a message to the parent component
    this.notify.emit('Message from child');
  }


}
