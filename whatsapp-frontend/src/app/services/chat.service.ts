// src/app/services/chat.service.ts
import { Injectable } from '@angular/core';
import { Client, IMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { Subject, Observable } from 'rxjs';

export interface ChatMessage {
  content: string;
  sender?: string;
  timestamp?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  private stompClient: Client | null = null;
  private messageSubject = new Subject<ChatMessage>();
  public messages$: Observable<ChatMessage> = this.messageSubject.asObservable();

  constructor() {}

  connect(): void {
    this.stompClient = new Client({
      webSocketFactory: () => new SockJS('http://localhost:8080/ws'),
      reconnectDelay: 5000,
      debug: (msg: string) => console.log('STOMP: ', msg)
    });

    this.stompClient.onConnect = (frame) => {
      console.log('Connected: ', frame);

      // Subscribe to public topic
      this.stompClient?.subscribe('/topic/public', (message: IMessage) => {
        if (message.body) {
          const chatMessage: ChatMessage = JSON.parse(message.body);
          this.messageSubject.next(chatMessage);
        }
      });
    };

    this.stompClient.onStompError = (frame) => {
      console.error('Broker error: ', frame.headers['message']);
      console.error('Details: ', frame.body);
      alert('WebSocket broker error! Check backend.');
    };

    this.stompClient.onWebSocketError = (event) => {
      console.error('WebSocket error: ', event);
      alert('WebSocket connection failed! Is backend running?');
    };

    this.stompClient.onWebSocketClose = (event) => {
      console.warn('WebSocket closed: ', event);
    };

    this.stompClient.activate();
  }

  sendMessage(content: string): void {
    if (this.stompClient && content.trim()) {
      const chatMessage: ChatMessage = { content };
      this.stompClient.publish({
        destination: '/app/chat.send',
        body: JSON.stringify(chatMessage),
      });
    }
  }

  disconnect(): void {
    if (this.stompClient) {
      this.stompClient.deactivate();
      this.stompClient = null;
      console.log('Disconnected from WebSocket.');
    }
  }
}
