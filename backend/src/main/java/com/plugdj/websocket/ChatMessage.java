package com.plugdj.websocket;

import lombok.*;

@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ChatMessage {
    private String username;
    private String content;
    private long timestamp;
}
