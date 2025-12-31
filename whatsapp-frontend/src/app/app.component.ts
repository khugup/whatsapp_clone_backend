import { Component } from '@angular/core';
import { ChatInputComponent } from './components/chat-input/chat-input.component';
import { ChatWindowComponent } from './components/chat-window/chat-window.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ChatInputComponent, ChatWindowComponent],
  template: `
    <h1>Chat App</h1>
    <app-chat-window></app-chat-window>
    <app-chat-input></app-chat-input>
  `,
})
export class AppComponent {}
