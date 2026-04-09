package com.plugdj.websocket;

import com.plugdj.redis.RoomStateService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.security.Principal;

@Controller
@RequiredArgsConstructor
public class PlayerController {

    private final SimpMessagingTemplate messagingTemplate;
    private final RoomStateService roomStateService;

    // DJ가 트랙 시작: /app/room/{roomId}/player.play
    // 브로드캐스트: /topic/room/{roomId}/player
    @MessageMapping("/room/{roomId}/player.play")
    public void playTrack(@DestinationVariable Long roomId,
                          @Payload PlayerMessage message,
                          Principal principal) {
        roomStateService.updateCurrentTrack(
                roomId, message.getYoutubeId(), message.getTitle(), principal.getName()
        );
        message.setDjUsername(principal.getName());
        message.setStartedAt(System.currentTimeMillis());
        messagingTemplate.convertAndSend("/topic/room/" + roomId + "/player", message);
    }

    // 투표: /app/room/{roomId}/vote
    // 브로드캐스트: /topic/room/{roomId}/vote
    @MessageMapping("/room/{roomId}/vote")
    public void vote(@DestinationVariable Long roomId,
                     @Payload VoteMessage message,
                     Principal principal) {
        message.setUsername(principal.getName());

        if (message.getVoteType() == VoteMessage.VoteType.WOOT) {
            roomStateService.addWoot(roomId);
        } else {
            roomStateService.addMeh(roomId);
        }

        var state = roomStateService.getState(roomId);
        if (state != null) {
            message.setWootCount(state.getWootCount());
            message.setMehCount(state.getMehCount());
        }

        messagingTemplate.convertAndSend("/topic/room/" + roomId + "/vote", message);
    }
}
