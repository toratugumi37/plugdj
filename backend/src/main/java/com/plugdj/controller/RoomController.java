package com.plugdj.controller;

import com.plugdj.dto.RoomDto;
import com.plugdj.service.RoomService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rooms")
@RequiredArgsConstructor
public class RoomController {

    private final RoomService roomService;

    @GetMapping
    public ResponseEntity<List<RoomDto.Response>> getPublicRooms() {
        return ResponseEntity.ok(roomService.getPublicRooms());
    }

    @GetMapping("/{roomId}")
    public ResponseEntity<RoomDto.Response> getRoom(@PathVariable Long roomId) {
        return ResponseEntity.ok(roomService.getRoom(roomId));
    }

    @PostMapping
    public ResponseEntity<RoomDto.Response> createRoom(
            @Valid @RequestBody RoomDto.CreateRequest request,
            @AuthenticationPrincipal String email) {
        return ResponseEntity.ok(roomService.createRoom(request, email));
    }
}
