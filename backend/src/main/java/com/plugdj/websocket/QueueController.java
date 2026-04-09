package com.plugdj.websocket;

import com.plugdj.entity.Room;
import com.plugdj.entity.RoomQueue;
import com.plugdj.entity.User;
import com.plugdj.repository.RoomQueueRepository;
import com.plugdj.repository.RoomRepository;
import com.plugdj.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.transaction.annotation.Transactional;

import java.security.Principal;
import java.util.List;
import java.util.stream.Collectors;

@Controller
@RequiredArgsConstructor
public class QueueController {

    private final SimpMessagingTemplate messagingTemplate;
    private final RoomQueueRepository roomQueueRepository;
    private final UserRepository userRepository;
    private final RoomRepository roomRepository;

    // DJ 큐 참가: /app/room/{roomId}/queue.join
    @Transactional
    @MessageMapping("/room/{roomId}/queue.join")
    public void joinQueue(@DestinationVariable Long roomId, Principal principal) {
        User user = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new IllegalArgumentException("유저를 찾을 수 없습니다."));
        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new IllegalArgumentException("룸을 찾을 수 없습니다."));

        if (!roomQueueRepository.existsByRoomIdAndUserId(roomId, user.getId())) {
            int position = (int) roomQueueRepository.countByRoomId(roomId);
            RoomQueue entry = RoomQueue.builder()
                    .room(room)
                    .user(user)
                    .position(position)
                    .build();
            roomQueueRepository.save(entry);
        }

        broadcastQueue(roomId);
    }

    // DJ 큐 이탈: /app/room/{roomId}/queue.leave
    @Transactional
    @MessageMapping("/room/{roomId}/queue.leave")
    public void leaveQueue(@DestinationVariable Long roomId, Principal principal) {
        User user = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new IllegalArgumentException("유저를 찾을 수 없습니다."));

        roomQueueRepository.deleteByRoomIdAndUserId(roomId, user.getId());

        // position 재정렬
        List<RoomQueue> remaining = roomQueueRepository.findAllByRoomIdOrderByPosition(roomId);
        for (int i = 0; i < remaining.size(); i++) {
            remaining.get(i).setPosition(i);
        }
        roomQueueRepository.saveAll(remaining);

        broadcastQueue(roomId);
    }

    private void broadcastQueue(Long roomId) {
        List<QueueEntryMessage> queue = roomQueueRepository
                .findAllByRoomIdOrderByPosition(roomId)
                .stream()
                .map(rq -> new QueueEntryMessage(rq.getUser().getUsername(), rq.getPosition()))
                .collect(Collectors.toList());

        messagingTemplate.convertAndSend("/topic/room/" + roomId + "/queue", queue);
    }
}
