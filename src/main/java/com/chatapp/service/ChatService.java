package com.chatapp.service;

import com.chatapp.model.ChatMessage;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ChatService {

    private final List<ChatMessage> messages = new ArrayList<>();

    public ChatMessage saveMessage(ChatMessage message) {
        message.setStatus("Sent");
        messages.add(message);
        return message;
    }

    public void markDelivered(ChatMessage message) {
        message.setStatus("Delivered");
    }

    public void markRead(ChatMessage message) {
        message.setStatus("Read");
    }

    public List<ChatMessage> getAllMessages() {
        return messages;
    }
}
