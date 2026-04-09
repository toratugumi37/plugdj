package com.plugdj.service;

import com.plugdj.dto.PlaylistDto;
import com.plugdj.entity.Playlist;
import com.plugdj.entity.Track;
import com.plugdj.entity.User;
import com.plugdj.repository.PlaylistRepository;
import com.plugdj.repository.TrackRepository;
import com.plugdj.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PlaylistService {

    private final PlaylistRepository playlistRepository;
    private final TrackRepository trackRepository;
    private final UserRepository userRepository;

    @Transactional
    public PlaylistDto.PlaylistResponse createPlaylist(String name, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("유저를 찾을 수 없습니다."));

        Playlist playlist = Playlist.builder()
                .name(name)
                .user(user)
                .build();

        playlistRepository.save(playlist);
        return new PlaylistDto.PlaylistResponse(playlist.getId(), playlist.getName(), java.util.List.of());
    }

    @Transactional(readOnly = true)
    public List<PlaylistDto.PlaylistResponse> getMyPlaylists(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("유저를 찾을 수 없습니다."));
        return playlistRepository.findAllByUserId(user.getId()).stream()
                .map(pl -> new PlaylistDto.PlaylistResponse(
                        pl.getId(),
                        pl.getName(),
                        pl.getTracks().stream()
                                .map(t -> new PlaylistDto.TrackResponse(
                                        t.getId(), t.getYoutubeId(), t.getTitle(),
                                        t.getArtist(), t.getThumbnailUrl(), t.getDuration(), t.getTrackOrder()))
                                .collect(java.util.stream.Collectors.toList())
                ))
                .collect(java.util.stream.Collectors.toList());
    }

    @Transactional
    public PlaylistDto.TrackResponse addTrack(Long playlistId, PlaylistDto.AddTrackRequest request, String userEmail) {
        Playlist playlist = playlistRepository.findById(playlistId)
                .orElseThrow(() -> new IllegalArgumentException("플레이리스트를 찾을 수 없습니다."));

        if (!playlist.getUser().getEmail().equals(userEmail)) {
            throw new IllegalArgumentException("권한이 없습니다.");
        }

        int order = playlist.getTracks().size();

        Track track = Track.builder()
                .youtubeId(request.getYoutubeId())
                .title(request.getTitle())
                .artist(request.getArtist())
                .thumbnailUrl(request.getThumbnailUrl())
                .duration(request.getDuration())
                .playlist(playlist)
                .trackOrder(order)
                .build();

        trackRepository.save(track);

        return new PlaylistDto.TrackResponse(
                track.getId(), track.getYoutubeId(), track.getTitle(),
                track.getArtist(), track.getThumbnailUrl(), track.getDuration(), track.getTrackOrder()
        );
    }

    @Transactional
    public void deleteTrack(Long trackId, String userEmail) {
        Track track = trackRepository.findById(trackId)
                .orElseThrow(() -> new IllegalArgumentException("트랙을 찾을 수 없습니다."));

        if (!track.getPlaylist().getUser().getEmail().equals(userEmail)) {
            throw new IllegalArgumentException("권한이 없습니다.");
        }

        trackRepository.delete(track);
    }
}
