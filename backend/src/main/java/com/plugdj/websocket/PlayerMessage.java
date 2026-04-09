package com.plugdj.websocket;

import lombok.*;

@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PlayerMessage {
    private String youtubeId;
    private String title;
    private String djUsername;
    private long startedAt;
}
