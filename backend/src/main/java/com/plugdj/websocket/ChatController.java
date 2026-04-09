package com.plugdj.websocket;

import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.security.Principal;

@Controller
@RequiredArgsConstructor
public class ChatController {

    private final SimpMessagingTemplate messagingTemplate;

    // 클라이언트: /app/room/{roomId}/chat.send
    // 브로드캐스트: /topic/room/{roomId}/chat
    @MessageMapping("/room/{roomId}/chat.send")
    public void sendMessage(@DestinationVariable Long roomId,
                            @Payload ChatMessage message,
                            Principal principal) {
        message.setUsername(principal.getName());
        message.setTimestamp(System.currentTimeMillis());
        messagingTemplate.convertAndSend("/topic/room/" + roomId + "/chat", message);
    }
}
