package com.plugdj.websocket;

import lombok.*;

@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VoteMessage {
    public enum VoteType { WOOT, MEH }
    private String username;
    private VoteType voteType;
    private int wootCount;
    private int mehCount;
}
