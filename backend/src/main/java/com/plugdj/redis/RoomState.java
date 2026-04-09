package com.plugdj.redis;

import lombok.*;

@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RoomState {
    private Long roomId;
    private String currentYoutubeId;
    private String currentTitle;
    private String currentDjUsername;
    private long startedAt;      // epoch millis
    private int wootCount;
    private int mehCount;
}
