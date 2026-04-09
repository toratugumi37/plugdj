package com.plugdj.controller;

import com.plugdj.dto.PlaylistDto;
import com.plugdj.service.PlaylistService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/playlists")
@RequiredArgsConstructor
public class PlaylistController {

    private final PlaylistService playlistService;

    @GetMapping
    public ResponseEntity<List<PlaylistDto.PlaylistResponse>> getMyPlaylists(@AuthenticationPrincipal String email) {
        return ResponseEntity.ok(playlistService.getMyPlaylists(email));
    }

    @PostMapping
    public ResponseEntity<PlaylistDto.PlaylistResponse> createPlaylist(
            @Valid @RequestBody PlaylistDto.CreateRequest request,
            @AuthenticationPrincipal String email) {
        return ResponseEntity.ok(playlistService.createPlaylist(request.getName(), email));
    }

    @PostMapping("/{playlistId}/tracks")
    public ResponseEntity<PlaylistDto.TrackResponse> addTrack(
            @PathVariable Long playlistId,
            @Valid @RequestBody PlaylistDto.AddTrackRequest request,
            @AuthenticationPrincipal String email) {
        return ResponseEntity.ok(playlistService.addTrack(playlistId, request, email));
    }

    @DeleteMapping("/tracks/{trackId}")
    public ResponseEntity<Void> deleteTrack(
            @PathVariable Long trackId,
            @AuthenticationPrincipal String email) {
        playlistService.deleteTrack(trackId, email);
        return ResponseEntity.noContent().build();
    }
}
