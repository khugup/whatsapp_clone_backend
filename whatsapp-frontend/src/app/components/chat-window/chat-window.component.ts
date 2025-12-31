// src/app/components/chat-window/chat-window.component.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { ChatService, ChatMessage } from '../../services/chat.service';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chat-window',
  templateUrl: './chat-window.component.html',
  standalone: true,
  imports: [CommonModule]
})
export class ChatWindowComponent implements OnInit, OnDestroy {

  messages: ChatMessage[] = [];
  private subscription: Subscription | null = null;

  constructor(private chatService: ChatService) {}

  ngOnInit(): void {
    this.chatService.connect();
    this.subscription = this.chatService.messages$.subscribe((msg) => {
      this.messages.push(msg);
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
    this.chatService.disconnect();
  }
}
