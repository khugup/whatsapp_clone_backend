package com.chatapp.controller;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

import com.chatapp.model.ChatMessage;
import com.chatapp.service.ChatService;

@Controller
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @MessageMapping("/send")
    @SendTo("/topic/messages")
    public ChatMessage sendMessage(ChatMessage message) {

        chatService.saveMessage(message);
        chatService.markDelivered(message);

        return message;
    }

    @MessageMapping("/read")
    public void readMessage(ChatMessage message) {
        chatService.markRead(message);
    }
}

