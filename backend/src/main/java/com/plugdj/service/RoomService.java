package com.plugdj.service;

import com.plugdj.dto.RoomDto;
import com.plugdj.entity.Room;
import com.plugdj.entity.User;
import com.plugdj.repository.RoomRepository;
import com.plugdj.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RoomService {

    private final RoomRepository roomRepository;
    private final UserRepository userRepository;

    @Transactional
    public RoomDto.Response createRoom(RoomDto.CreateRequest request, String ownerEmail) {
        if (roomRepository.existsByName(request.getName())) {
            throw new IllegalArgumentException("이미 존재하는 룸 이름입니다.");
        }

        User owner = userRepository.findByEmail(ownerEmail)
                .orElseThrow(() -> new IllegalArgumentException("유저를 찾을 수 없습니다."));

        Room room = Room.builder()
                .name(request.getName())
                .description(request.getDescription())
                .owner(owner)
                .maxDjs(request.getMaxDjs() > 0 ? request.getMaxDjs() : 5)
                .isPrivate(request.isPrivate())
                .build();

        roomRepository.save(room);
        return toResponse(room);
    }

    @Transactional(readOnly = true)
    public List<RoomDto.Response> getPublicRooms() {
        return roomRepository.findAllByIsPrivateFalse()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public RoomDto.Response getRoom(Long roomId) {
        Room room = roomRepository.findById(roomId)
                .orElseThrow(() -> new IllegalArgumentException("룸을 찾을 수 없습니다."));
        return toResponse(room);
    }

    private RoomDto.Response toResponse(Room room) {
        return new RoomDto.Response(
                room.getId(),
                room.getName(),
                room.getDescription(),
                room.getOwner().getUsername(),
                room.getMaxDjs(),
                room.isPrivate()
        );
    }
}
