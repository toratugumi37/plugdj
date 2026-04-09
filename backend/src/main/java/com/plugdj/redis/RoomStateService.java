package com.plugdj.redis;

import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
public class RoomStateService {

    private final RedisTemplate<String, Object> redisTemplate;

    private static final String KEY_PREFIX = "room:state:";
    private static final long TTL_HOURS = 24;

    private String key(Long roomId) {
        return KEY_PREFIX + roomId;
    }

    public RoomState getState(Long roomId) {
        return (RoomState) redisTemplate.opsForValue().get(key(roomId));
    }

    public void setState(RoomState state) {
        redisTemplate.opsForValue().set(key(state.getRoomId()), state, TTL_HOURS, TimeUnit.HOURS);
    }

    public void updateCurrentTrack(Long roomId, String youtubeId, String title, String djUsername) {
        RoomState state = getOrCreate(roomId);
        state.setCurrentYoutubeId(youtubeId);
        state.setCurrentTitle(title);
        state.setCurrentDjUsername(djUsername);
        state.setStartedAt(System.currentTimeMillis());
        state.setWootCount(0);
        state.setMehCount(0);
        setState(state);
    }

    public void addWoot(Long roomId) {
        RoomState state = getOrCreate(roomId);
        state.setWootCount(state.getWootCount() + 1);
        setState(state);
    }

    public void addMeh(Long roomId) {
        RoomState state = getOrCreate(roomId);
        state.setMehCount(state.getMehCount() + 1);
        setState(state);
    }

    public void clearState(Long roomId) {
        redisTemplate.delete(key(roomId));
    }

    private RoomState getOrCreate(Long roomId) {
        RoomState state = getState(roomId);
        if (state == null) {
            state = RoomState.builder().roomId(roomId).build();
        }
        return state;
    }
}
